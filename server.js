const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const jwt = require('jsonwebtoken');

const Food = require('./models/Food');
const Category = require('./models/Category');
const User = require('./models/User');

const app = express();
const PORT = 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'ecofeast-secret-key-2024';

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Middleware to verify JWT
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1] || req.query.token;
  if (!token) return res.status(401).json({ message: 'No token provided' });
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// read JSON file (used for migration only)
const dbFile = path.join(__dirname, 'foodData.json');
function readDB() {
  try {
    const data = fs.readFileSync(dbFile, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading database:', err);
    return { foods: [], categories: [] };
  }
}

// If an external Mongo URI is provided, use it. Otherwise start an in-memory MongoDB for local runs.
let mongoServer;
async function connectDatabase() {
  const externalUri = process.env.MONGO_URI || process.env.MONGODB_URI;
  if (externalUri) {
    await mongoose.connect(externalUri, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to external MongoDB');

    // if collections empty, migrate from JSON file
    const foodCount = await Food.countDocuments();
    if (foodCount === 0) {
      const data = readDB();
      if (data.foods && data.foods.length) {
        await Food.insertMany(data.foods.map(f => ({
          itemName: f.itemName,
          category: f.category,
          quantity: f.quantity,
          expiryDate: f.expiryDate,
          location: f.location,
          condition: f.condition,
          description: f.description,
          dateAdded: f.dateAdded,
          status: f.status
        })));
        console.log(`Migrated ${data.foods.length} food items from JSON`);
      }
      if (data.categories && data.categories.length) {
        await Promise.all(data.categories.map(c => new Category({ name: c }).save()));
        console.log(`Migrated ${data.categories.length} categories from JSON`);
      }
    }
    
    // Initialize OTC codes if user collection is empty
    await initializeOTCCodes();
  } else {
    mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Started in-memory MongoDB');

    // seed default categories if empty
    const count = await Category.countDocuments();
    if (count === 0) {
      const defaultCats = ['Fruits', 'Vegetables', 'Dairy', 'Grains', 'Protein', 'Beverages', 'Prepared Food'];
      await Promise.all(defaultCats.map(c => new Category({ name: c }).save()));
      console.log('Seeded default categories');
    }
    
    // Initialize OTC codes
    await initializeOTCCodes();
  }
}

// Generate OTC codes
async function initializeOTCCodes() {
  try {
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      const otcCodes = [];
      
      // Generate 1 admin OTC
      const adminOTC = generateOTC();
      await new User({ otc: adminOTC, role: 'admin' }).save();
      otcCodes.push({ role: 'admin', otc: adminOTC });
      
      // Generate 4 donor OTCs
      for (let i = 0; i < 4; i++) {
        const donorOTC = generateOTC();
        await new User({ otc: donorOTC, role: 'donor' }).save();
        otcCodes.push({ role: 'donor', otc: donorOTC });
      }
      
      console.log('\n🔐 ONE-TIME CODES GENERATED:');
      console.log('=====================================');
      otcCodes.forEach((code, index) => {
        console.log(`${code.role.toUpperCase()} ${index + 1}: ${code.otc}`);
      });
      console.log('=====================================\n');
      
      // Save OTC codes to a file for reference
      fs.writeFileSync(path.join(__dirname, 'OTC_CODES.txt'), otcCodes.map(c => `${c.role}: ${c.otc}`).join('\n'));
    }
  } catch (error) {
    console.error('Error initializing OTC codes:', error);
  }
}

function generateOTC() {
  return 'OTC-' + Math.random().toString(36).substr(2, 9).toUpperCase();
}

// Routes

// ====== AUTHENTICATION ROUTES ======

// Admin Registration with OTC
app.post('/api/auth/admin-register', async (req, res) => {
  try {
    const { email, password, name, otc } = req.body;
    
    if (!email || !password || !name || !otc) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    
    // Check if OTC is valid
    const validUser = await User.findOne({ otc });
    if (!validUser || validUser.role !== 'admin') {
      return res.status(400).json({ message: 'Invalid OTC or not admin' });
    }
    
    // Update user with credentials
    validUser.email = email;
    validUser.password = password;
    validUser.name = name;
    validUser.otc = null;
    validUser.isVerified = true;
    await validUser.save();
    
    const token = jwt.sign({ id: validUser._id, email: validUser.email, role: 'admin' }, JWT_SECRET, { expiresIn: '24h' });
    res.json({ message: 'Registration successful', token, admin: { id: validUser._id, email: validUser.email, name: validUser.name } });
  } catch (error) {
    console.error('Admin register error:', error);
    res.status(500).json({ message: 'Registration failed' });
  }
});

// Admin Login
app.post('/api/auth/admin-login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password required' });
    }
    
    const user = await User.findOne({ email, role: 'admin' });
    if (!user || !user.isVerified) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    const isValid = await user.comparePassword(password);
    if (!isValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    const token = jwt.sign({ id: user._id, email: user.email, role: 'admin' }, JWT_SECRET, { expiresIn: '24h' });
    res.json({ message: 'Login successful', token, admin: { id: user._id, email: user.email, name: user.name } });
  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({ message: 'Login failed' });
  }
});

// Donor Registration with OTC
app.post('/api/auth/donor-register', async (req, res) => {
  try {
    const { email, password, name, otc } = req.body;
    
    if (!email || !password || !name || !otc) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    
    // Check if OTC is valid
    const validUser = await User.findOne({ otc });
    if (!validUser || validUser.role !== 'donor') {
      return res.status(400).json({ message: 'Invalid OTC or not donor' });
    }
    
    // Update user with credentials
    validUser.email = email;
    validUser.password = password;
    validUser.name = name;
    validUser.otc = null;
    validUser.isVerified = true;
    await validUser.save();
    
    const token = jwt.sign({ id: validUser._id, email: validUser.email, role: 'donor' }, JWT_SECRET, { expiresIn: '24h' });
    res.json({ message: 'Registration successful', token, donor: { id: validUser._id, email: validUser.email, name: validUser.name } });
  } catch (error) {
    console.error('Donor register error:', error);
    res.status(500).json({ message: 'Registration failed' });
  }
});

// Donor Login
app.post('/api/auth/donor-login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password required' });
    }
    
    const user = await User.findOne({ email, role: 'donor' });
    if (!user || !user.isVerified) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    const isValid = await user.comparePassword(password);
    if (!isValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    const token = jwt.sign({ id: user._id, email: user.email, role: 'donor' }, JWT_SECRET, { expiresIn: '24h' });
    res.json({ message: 'Login successful', token, donor: { id: user._id, email: user.email, name: user.name } });
  } catch (error) {
    console.error('Donor login error:', error);
    res.status(500).json({ message: 'Login failed' });
  }
});

// Get OTC codes (for admin setup only)
app.get('/api/auth/otc-codes', async (req, res) => {
  try {
    const codes = await User.find({ otc: { $ne: null } }, 'role otc');
    res.json(codes);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching OTC codes' });
  }
});

// ====== FOOD ROUTES ======

// Get all foods
app.get('/api/foods', async (req, res) => {
  try {
    const foods = await Food.find().sort({ dateAdded: 1 });
    res.json(foods);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get food by ID
app.get('/api/foods/:id', async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) return res.status(404).json({ message: 'Food item not found' });
    res.json(food);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add new food
app.post('/api/foods', async (req, res) => {
  try {
    const { itemName, category, quantity, expiryDate, location, condition, description } = req.body;
    if (!itemName || !category || !quantity) return res.status(400).json({ message: 'Missing required fields' });

    const food = new Food({
      itemName,
      category,
      quantity: parseInt(quantity, 10),
      expiryDate: expiryDate || '',
      location: location || 'Not specified',
      condition: condition || 'Good',
      description: description || ''
    });
    const saved = await food.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update food
app.put('/api/foods/:id', async (req, res) => {
  try {
    const updates = req.body;
    const updated = await Food.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!updated) return res.status(404).json({ message: 'Food item not found' });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete food
app.delete('/api/foods/:id', async (req, res) => {
  try {
    const deleted = await Food.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Food item not found' });
    res.json(deleted);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get categories
app.get('/api/categories', async (req, res) => {
  try {
    const cats = await Category.find().sort({ name: 1 }).select('name -_id');
    res.json(cats.map(c => c.name));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add new category
app.post('/api/categories', async (req, res) => {
  try {
    const { category } = req.body;
    if (!category) return res.status(400).json({ message: 'Category name is required' });
    const exists = await Category.findOne({ name: category });
    if (exists) return res.status(400).json({ message: 'Category already exists' });
    const saved = await new Category({ name: category }).save();
    res.status(201).json({ category: saved.name });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get statistics
app.get('/api/stats', async (req, res) => {
  try {
    const foods = await Food.find();
    const stats = {
      totalItems: foods.length,
      totalQuantity: foods.reduce((sum, f) => sum + (f.quantity || 0), 0),
      byCategory: {},
      byCondition: {},
      expiringSoon: 0
    };

    const now = new Date();
    foods.forEach(food => {
      stats.byCategory[food.category] = (stats.byCategory[food.category] || 0) + (food.quantity || 0);
      stats.byCondition[food.condition] = (stats.byCondition[food.condition] || 0) + 1;
      if (food.expiryDate) {
        const expiry = new Date(food.expiryDate);
        const days = Math.floor((expiry - now) / (1000 * 60 * 60 * 24));
        if (days >= 0 && days <= 7) stats.expiringSoon++;
      }
    });

    res.json(stats);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Connect DB then start server
connectDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`\n🚀 Food Management System running on http://localhost:${PORT}`);
    console.log(`📊 API available at http://localhost:${PORT}/api\n`);
  });
}).catch(err => {
  console.error('Failed to connect database:', err);
  process.exit(1);
});

