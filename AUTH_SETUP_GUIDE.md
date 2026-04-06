# EcoFeast - Authentication Setup Guide

## One-Time Codes (OTCs) for Initial Setup

Here are your 5 one-time codes to register admin and donor accounts:

### Admin Account
- **Role**: Admin (Dashboard Access)
- **OTC Code**: `OTC-ADMIN001`
- **Registration Link**: `http://localhost:5000/admin-register.html`

### Donor Accounts (4 Available)
- **Donor 1 OTC**: `OTC-DONOR001`
  - **Registration Link**: `http://localhost:5000/donor-register.html`

- **Donor 2 OTC**: `OTC-DONOR002`
  - **Registration Link**: `http://localhost:5000/donor-register.html`

- **Donor 3 OTC**: `OTC-DONOR003`
  - **Registration Link**: `http://localhost:5000/donor-register.html`

- **Donor 4 OTC**: `OTC-DONOR004`
  - **Registration Link**: `http://localhost:5000/donor-register.html`

---

## Setup Instructions

### Step 1: Start the Application
```bash
npm start
```
The application will run on `http://localhost:5000`

### Step 2: Create Admin Account
1. Navigate to: `http://localhost:5000/admin-register.html`
2. Enter the following details:
   - **One-Time Code (OTC)**: `OTC-ADMIN001`
   - **Full Name**: Your Name
   - **Email**: admin@ecofeast.com
   - **Password**: Create a strong password (minimum 6 characters)
   - **Confirm Password**: Re-enter the same password
3. Click "Create Admin Account"
4. You'll be redirected to the Dashboard

### Step 3: Create Donor Accounts
1. Navigate to: `http://localhost:5000/donor-register.html`
2. For each donor, use one of the OTC codes:
   - `OTC-DONOR001`, `OTC-DONOR002`, `OTC-DONOR003`, or `OTC-DONOR004`
3. Enter donor details (Name, Email, Password)
4. Click "Create Donor Account"

### Step 4: Admin Login
- **URL**: `http://localhost:5000/admin-login.html`
- **Email**: admin@ecofeast.com
- **Password**: Your admin password

### Step 5: Donor Login
- **URL**: `http://localhost:5000/donor-login.html`
- **Email**: Your registered donor email
- **Password**: Your donor password

---

## Features

### Admin Dashboard
- View all food items in inventory
- Add new food items
- Edit existing items
- Delete items
- View statistics and analytics
- Manage inventory conditions and expiry dates

### Donor Page
- Submit new food donations
- View donation status
- Track donation history
- Receive confirmation of donations

---

## Security Notes

- Passwords are hashed using bcryptjs before storage
- Authentication uses JWT (JSON Web Tokens) for secure sessions
- Tokens expire after 24 hours
- All API requests are protected with token verification

---

## Troubleshooting

### "Invalid OTC" Error
- Make sure you're using the correct OTC code
- Each OTC can only be used once
- Check for typos in the OTC code

### "Module Not Found" Error
- Run `npm install` to install all dependencies
- Make sure you're in the project directory
- Check if all required packages are installed

### Cannot Connect to Server
- Ensure the server is running: `npm start`
- Check if port 5000 is available
- Try accessing `http://localhost:5000` directly

---

## Available Endpoints

### Authentication
- `POST /api/auth/admin-register` - Register as admin
- `POST /api/auth/admin-login` - Login as admin
- `POST /api/auth/donor-register` - Register as donor
- `POST /api/auth/donor-login` - Login as donor
- `GET /api/auth/otc-codes` - View all OTC codes

### Foods (Protected)
- `GET /api/foods` - Get all food items
- `POST /api/foods` - Create new food item
- `GET /api/foods/:id` - Get specific food item
- `PUT /api/foods/:id` - Update food item
- `DELETE /api/foods/:id` - Delete food item
- `GET /api/stats` - Get inventory statistics

### Categories
- `GET /api/categories` - Get all categories

---

**Created**: February 27, 2026
**Status**: Ready for deployment
