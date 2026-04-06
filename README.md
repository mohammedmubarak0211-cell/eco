# 🌿 EcoFeast - Food Management System

A beautiful, modern food management and donation system built with **Node.js**, **Express**, **HTML5**, and **CSS3**.

## ✨ Features

- 📊 **Dashboard** - Real-time statistics and analytics
- 📦 **Inventory Management** - Add, edit, and delete food items
- 🏷️ **Category Management** - Create and organize food categories
- 🔍 **Advanced Filtering** - Search by name, category, and condition
- 📈 **Analytics** - Visual charts and statistics
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- 🚀 **Modern UI** - Beautiful gradient design with smooth animations
- ⚡ **Fast & Lightweight** - No database setup required (uses JSON)

## 🛠️ Tech Stack

- **Backend**: Node.js + Express.js 
- **Frontend**: HTML5 + CSS3 + Vanilla JavaScript
- **Data Storage**: MongoDB (in-memory by default, configurable via `MONGO_URI`)
- **Icons**: Font Awesome 6.4

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

## 🚀 Installation & start

1. **Clone or navigate to the project directory**:
```bash
cd "c:\Users\acer\Downloads\ecofeast---smart-food-donation-management - Copy"
```

2. **Install Node dependencies**:
```bash
npm install
```

4. **Start the Node/Express server** (runs on port 5000 by default):

```bash
npm start
```

The server uses an in-memory MongoDB instance by default. To connect to an external MongoDB:

```bash
set MONGO_URI=mongodb://localhost:27017/ecofeast    # Windows PowerShell
npm start
```

The server will migrate any existing `foodData.json` contents into the database on first run.

5. **Open in your browser**:
```
http://localhost:5000
```

The JavaScript frontend is automatically served from the Node.js server. All API calls are routed to `http://localhost:5000/api`.

## 📱 Features Overview

### Dashboard
- **Total Items Count** - Number of food items in inventory
- **Total Quantity** - Combined quantity of all items
- **Expiring Soon** - Items expiring within 7 days
- **Category Distribution** - Visual breakdown by category
- **Condition Overview** - Status by condition
- **Recent Items Table** - Latest added items

### Manage Food
- View all food items in a beautiful card layout
- Filter by name, category, and condition
- Edit existing items
- Delete items with confirmation
- View detailed information for each item

### Add Food
- Comprehensive form to add new items
- Fields: Name, Category, Quantity, Expiry Date, Condition, Location, Description
- Form validation
- Success notifications

### Categories
- View all existing categories
- Add new categories
- Clean, badge-style display

## 🎨 Design Features

- **Modern Gradient**: Beautiful green gradient throughout
- **Dark Mode Ready**: Professional color scheme
- **Smooth Animations**: All transitions are smooth and professional
- **Responsive Layout**: Mobile-first approach
- **Cards & Shadows**: Clean, modern card-based design
- **Status Badges**: Color-coded status indicators
- **Progress Bars**: Visual representation of data

## 📊 API Endpoints

### Foods
- `GET /api/foods` - Get all foods
- `GET /api/foods/:id` - Get specific food
- `POST /api/foods` - Add new food
- `PUT /api/foods/:id` - Update food
- `DELETE /api/foods/:id` - Delete food

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Add new category

### Statistics
- `GET /api/stats` - Get statistics

## 📂 Project Structure

```
project/
├── server.js              # Express server
├── package.json           # Dependencies
├── foodData.json          # Database (auto-created)
├── public/
│   ├── index.html         # Main HTML
│   ├── styles.css         # Styling
│   └── script.js          # Frontend logic
└── README.md              # This file
```

## 🎯 Usage Examples

### Adding a Food Item
1. Click "Add Food" in the sidebar
2. Fill in the details (Name, Category, Quantity, etc.)
3. Click "Add Item"

### Managing Food
1. Click "Manage Food" to see all items
2. Use filters to search
3. Click edit icon to modify
4. Click delete icon to remove

### Creating Categories
1. Click "Categories" in sidebar
2. Enter category name and click "Add Category"
3. New categories appear as badges

### Dashboard Analytics
- View real-time statistics
- See category distribution
- Monitor expiring items
- Check recent additions

## 🔧 Customization

### Change Server Port
Edit in `server.js`:
```javascript
const PORT = 5000; // Change this
```

### Add New Fields
1. Update form in `index.html`
2. Modify API in `server.js`
3. Update JavaScript handlers in `script.js`

### Modify Colors
Edit CSS variables in `styles.css`:
```css
--primary-color: #00a651;
--secondary-color: #2ecc71;
```

## 📝 Data Structure

Each food item contains:
```javascript
{
  id: "uuid",
  itemName: "Apple",
  category: "Fruits",
  quantity: 50,
  expiryDate: "2026-03-15",
  location: "Warehouse A",
  condition: "Good",
  description: "Fresh apples",
  dateAdded: "2026-02-26T...",
  status: "Available"
}
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# On Windows, find and kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

### Dependencies Not Installing
```bash
npm cache clean --force
npm install
```

### Blank Page
- Check browser console for errors
- Ensure server is running
- Clear browser cache

## 🤝 Contributing

Feel free to fork, modify, and enhance this project!

## 📄 License

This project is open source and available for educational and commercial use.

## 🎉 Features Coming Soon

- Database integration (MongoDB/PostgreSQL)
- User authentication
- Donation tracking
- Email notifications
- Export reports (PDF/Excel)
- Mobile app
- Real-time sync

## 📞 Support

For issues or questions, check the code comments or create an issue in the repository.

## 🌟 Credits

Built with ❤️ for food waste management and sustainable living.

---

**Happy Food Management! 🥗🍎🥕**
