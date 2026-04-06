# 🚀 Quick Start Guide - EcoFeast Food Management System

## Option 1: Run from Command Line

### Step 1: Open Terminal/PowerShell
Navigate to the project folder:
```bash
cd "c:\Users\acer\Downloads\ecofeast---smart-food-donation-management - Copy"
```

### Step 2: Install Dependencies (if not already done)
```bash
npm install
```

### Step 3: Start the Server
```bash
npm start
```

You should see:
```
🚀 Food Management System running on http://localhost:5000
📊 API available at http://localhost:5000/api
```

### Step 4: Open in Browser
Open your browser and go to:
```
http://localhost:5000
```

---

## 🎯 What You Can Do

### Dashboard Tab
- View total food items count
- See total quantity in inventory
- Check items expiring soon
- View categories and condition breakdown
- See recent items added

### Manage Food Tab
- View all food items in card format
- Search by item name
- Filter by category and condition
- Edit any food item
- Delete food items

### Add Food Tab
- Add new food items with details:
  - Item Name
  - Category
  - Quantity
  - Expiry Date
  - Condition (Good/Fair/Poor)
  - Storage Location
  - Description

### Categories Tab
- View all available categories
- Add new categories
- See category management

---

## 💡 Sample Data to Try

Add these items to test the system:

**Item 1:**
- Name: Apples
- Category: Fruits
- Quantity: 50
- Condition: Good
- Location: Warehouse A

**Item 2:**
- Name: Spinach
- Category: Vegetables
- Quantity: 30
- Condition: Fair
- Location: Cooler B

**Item 3:**
- Name: Whole Wheat Bread
- Category: Grains
- Quantity: 20
- Condition: Good
- Location: Shelf 1

---

## 🎨 Beautiful Features

✅ Modern dark green gradient design
✅ Smooth animations and transitions
✅ Responsive on all devices
✅ Card-based layout
✅ Color-coded status badges
✅ Real-time statistics
✅ Interactive charts
✅ Professional typography

---

## ⚙️ Technical Details

- **Backend**: Node.js + Express
- **Frontend**: HTML5 + CSS3 + JavaScript
- **Data**: JSON (No database needed)
- **Port**: 5000

---

## 🔧 Stop the Server

Press `Ctrl + C` in the terminal to stop the server.

---

## 📱 Mobile Friendly

The system is fully responsive! Try it on:
- Desktop
- Tablet
- Mobile phones

---

## 🐛 Troubleshooting

### Issue: "Cannot find module 'express'"
**Solution:**
```bash
npm install express cors body-parser uuid
```

### Issue: "Port 5000 is already in use"
**Solution:**
On Windows PowerShell:
```powershell
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process
```

### Issue: Blank page loading
**Solution:**
1. Check browser console (F12)
2. Clear browser cache (Ctrl+Shift+Delete)
3. Restart the server

---

## 📊 API Endpoints

Access these directly in browser or API client:

**Get all foods:**
```
http://localhost:5000/api/foods
```

**Get statistics:**
```
http://localhost:5000/api/stats
```

**Get categories:**
```
http://localhost:5000/api/categories
```

---

## 📚 File Structure

```
Project Root/
├── server.js              ← Main server file (Node.js)
├── package.json           ← Dependencies list
├── README.md              ← Full documentation
├── .env.example           ← Configuration template
├── .gitignore             ← Git ignore file
├── foodData.json          ← Auto-generated database
├── public/
│   ├── index.html         ← Main HTML page
│   ├── styles.css         ← All styling
│   └── script.js          ← Frontend logic
└── node_modules/          ← Installed packages
```

---

## 🎉 You're Ready!

Your food management system is ready to use. Enjoy managing your food inventory with style! 🌿

---

**Need Help?**
- Check the README.md for detailed documentation
- Review the code comments in server.js and script.js
- Check browser console for any errors (F12)

---

**Happy Food Management! 🥗🍎🥕**
