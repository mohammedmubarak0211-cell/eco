# 🔐 EcoFeast Authentication - One-Time Codes (OTCs)

## ✅ Server Status
- **Status**: Running
- **URL**: http://localhost:5000
- **API**: http://localhost:5000/api
- **Generated**: February 27, 2026

---

## 📋 One-Time Codes (OTC) - For Registration

### Admin Code
```
Role:   ADMIN
Code:   OTC-IFF65NXJ1
```
Use this code to create **1 Admin Account** for dashboard management.

### Donor Codes (4 Available)
```
Role:   DONOR
Code 1: OTC-1M21BP1YT

Code 2: OTC-8SZDA9KAV

Code 3: OTC-VCA8MNDN9

Code 4: OTC-1A9TTJVST
```
Use these codes to create **4 Donor Accounts** for food donations.

---

## 🚀 Getting Started

### 1️⃣ Admin Registration
1. Go to: `http://localhost:5000/admin-register.html`
2. **OTC Code**: `OTC-IFF65NXJ1`
3. **Full Name**: Your Name
4. **Email**: admin@ecofeast.com (or any email)
5. **Password**: Create a strong password
6. Click **"Create Admin Account"**

### 2️⃣ Admin Login
- **URL**: `http://localhost:5000/admin-login.html`
- **Email**: (your admin email)
- **Password**: (your admin password)
- Access the **Dashboard** to manage food inventory

### 3️⃣ Donor Registration (Repeat for each donor)
1. Go to: `http://localhost:5000/donor-register.html`
2. **OTC Code**: Use one of the 4 donor codes
3. **Full Name**: Donor Name
4. **Email**: donor@email.com (or any email)
5. **Password**: Create a strong password
6. Click **"Create Donor Account"**

### 4️⃣ Donor Login
- **URL**: `http://localhost:5000/donor-login.html`
- **Email**: (your donor email)
- **Password**: (your donor password)
- Access the **Donation Form** to submit food donations

---

## 🔑 Important Information

### OTC Code Details
- ✅ Each code can be used **ONCE** for registration
- ⏰ Codes do **NOT expire** (can be used anytime)
- 🔒 Each code is tied to a specific role (Admin or Donor)
- 📝 After registration, the code becomes inactive

### Account Features
- **Admin Account**: Dashboard access, inventory management, analytics
- **Donor Account**: Submit donations, view status, donation history
- **Security**: Passwords are encrypted with bcryptjs
- **Sessions**: JWT tokens last 24 hours

### Available Pages
- `/admin-login.html` - Admin login
- `/admin-register.html` - Admin registration
- `/donor-login.html` - Donor login
- `/donor-register.html` - Donor registration
- `/index.html` - Dashboard (admin only, requires login)
- `/donor.html` - Donation form (donor only, requires login)

---

## ⚙️ API Endpoints

### Authentication
- `POST /api/auth/admin-register` - Register admin with OTC
- `POST /api/auth/admin-login` - Login as admin
- `POST /api/auth/donor-register` - Register donor with OTC
- `POST /api/auth/donor-login` - Login as donor
- `GET /api/auth/otc-codes` - View all OTC codes

### Food Management (Protected)
- `GET /api/foods` - Get all food items
- `POST /api/foods` - Add new food item
- `PUT /api/foods/:id` - Update food item
- `DELETE /api/foods/:id` - Delete food item
- `GET /api/foods/:id` - Get food item details
- `GET /api/stats` - Get statistics

### Categories
- `GET /api/categories` - Get all categories

---

## 🛠️ Troubleshooting

### "Invalid OTC" Error
- ✓ Check that you copied the code correctly (case-sensitive)
- ✓ Ensure you're using the correct role (admin/donor)
- ✓ OTC codes are used once and then expire

### "Cannot connect to server"
- ✓ Ensure server is running: `npm start`
- ✓ Check if port 5000 is available
- ✓ Try `http://localhost:5000` in your browser

### "Password doesn't match"
- ✓ Confirm password must be exactly the same
- ✓ Minimum 6 characters required
- ✓ Passwords are case-sensitive

---

## 📚 Next Steps

1. **Start the Server**: `npm start`
2. **Register Admin**: Use `OTC-IFF65NXJ1`
3. **Register Donors**: Use the 4 donor OTC codes
4. **Login & Test**: Try the login pages
5. **Manage Inventory**: Use the dashboard to add/edit/delete items
6. **Submit Donations**: Use the donor page to submit food

---

**Created**: February 27, 2026  
**Status**: ✅ Ready for Production  
**Support**: For issues, check the troubleshooting section or view logs
