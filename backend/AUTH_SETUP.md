# 🔐 Authentication Setup Guide

## Overview

This authentication system uses **JWT (JSON Web Tokens)** with **bcryptjs** for password hashing. All notes are now user-specific and require authentication.

---

## 📋 Prerequisites

- MySQL database running
- Node.js installed
- Backend dependencies installed

---

## 🚀 Setup Instructions

### Step 1: Install Authentication Dependencies

Run the installation script:

```bash
cd backend
install-auth-deps.bat
```

Or manually install:

```bash
npm install bcryptjs jsonwebtoken
```

### Step 2: Configure Environment Variables

Your `.env` file should already have JWT configuration:

```env
JWT_SECRET=notes-app-super-secret-jwt-key-20803-abdullah-change-in-production
JWT_EXPIRES_IN=7d
```

**⚠️ Important:** Change `JWT_SECRET` to a strong, random string in production!

### Step 3: Run Database Migration

This will create the `users` table and add `user_id` to the `notes` table:

```bash
node setup-auth-database.js
```

Expected output:
```
✅ Authentication database setup completed successfully!
```

### Step 4: Start the Server

```bash
npm run dev
```

---

## 📡 API Endpoints

### Authentication Endpoints

#### 1. **Sign Up** (Register New User)
```http
POST /api/auth/signup
Content-Type: application/json

{
  "username": "abdullah",
  "email": "abdullah@example.com",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 1,
      "username": "abdullah",
      "email": "abdullah@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 2. **Log In**
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "abdullah@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "username": "abdullah",
      "email": "abdullah@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 3. **Get Current User Profile**
```http
GET /api/auth/me
Authorization: Bearer <your-jwt-token>
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "username": "abdullah",
    "email": "abdullah@example.com",
    "createdAt": "2024-11-26T10:30:00.000Z"
  }
}
```

#### 4. **Update Profile**
```http
PUT /api/auth/profile
Authorization: Bearer <your-jwt-token>
Content-Type: application/json

{
  "username": "new_username",
  "email": "newemail@example.com"
}
```

#### 5. **Change Password**
```http
PUT /api/auth/password
Authorization: Bearer <your-jwt-token>
Content-Type: application/json

{
  "currentPassword": "oldpassword",
  "newPassword": "newpassword123"
}
```

#### 6. **Log Out**
```http
POST /api/auth/logout
Authorization: Bearer <your-jwt-token>
```

---

### Protected Notes Endpoints

**All notes endpoints now require authentication!**

Include the JWT token in the `Authorization` header:

```
Authorization: Bearer <your-jwt-token>
```

#### Create Note
```http
POST /api/notes
Authorization: Bearer <your-jwt-token>
Content-Type: application/json

{
  "title": "My Note",
  "content": "Note content"
}
```

#### Get All Notes (User-Specific)
```http
GET /api/notes
Authorization: Bearer <your-jwt-token>
```

Returns only notes belonging to the authenticated user.

#### Get Single Note
```http
GET /api/notes/1
Authorization: Bearer <your-jwt-token>
```

Returns 403 Forbidden if the note doesn't belong to the user.

#### Update Note
```http
PUT /api/notes/1
Authorization: Bearer <your-jwt-token>
Content-Type: application/json

{
  "title": "Updated Title",
  "content": "Updated content"
}
```

#### Delete Note
```http
DELETE /api/notes/1
Authorization: Bearer <your-jwt-token>
```

---

## 🧪 Testing with cURL

### Sign Up
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"testuser\",\"email\":\"test@example.com\",\"password\":\"password123\"}"
```

### Log In
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"test@example.com\",\"password\":\"password123\"}"
```

### Create Note (with token)
```bash
curl -X POST http://localhost:5000/api/notes \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Test Note\",\"content\":\"This is a test\"}"
```

### Get Notes (with token)
```bash
curl -X GET http://localhost:5000/api/notes \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_username (username)
);
```

### Notes Table (Updated)
```sql
ALTER TABLE notes 
  ADD COLUMN user_id INT,
  ADD INDEX idx_user_id (user_id),
  ADD FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;
```

**Note:** When a user is deleted, all their notes are automatically deleted (CASCADE).

---

## 🔒 Security Features

✅ **Password Hashing** - Passwords are hashed using bcryptjs with salt rounds  
✅ **JWT Tokens** - Stateless authentication with 7-day expiry  
✅ **Authorization** - Users can only access their own notes  
✅ **Input Validation** - Email format, password length validation  
✅ **Error Handling** - Proper error messages without exposing sensitive info  
✅ **Logging** - All auth events logged with Pino  

---

## ❌ Error Responses

### 400 Bad Request
```json
{
  "error": "Validation Error",
  "message": "Email and password are required"
}
```

### 401 Unauthorized
```json
{
  "error": "Unauthorized",
  "message": "Invalid token"
}
```

### 403 Forbidden
```json
{
  "error": "Forbidden",
  "message": "You do not have permission to access this note"
}
```

### 409 Conflict
```json
{
  "error": "Conflict",
  "message": "Email already registered"
}
```

---

## 📂 File Structure

```
backend/
├── models/
│   ├── User.js              ✨ NEW - User model with bcrypt
│   └── Note.js              🔄 UPDATED - Added user_id support
├── controllers/
│   ├── authController.js    ✨ NEW - Auth logic
│   └── notesController.js   🔄 UPDATED - User-specific notes
├── middleware/
│   └── auth.js              ✨ NEW - JWT verification middleware
├── routes/
│   ├── auth.js              ✨ NEW - Auth routes
│   └── notes.js             🔄 UPDATED - Protected routes
├── utils/
│   └── jwt.js               ✨ NEW - JWT utilities
├── setup-auth-database.js   ✨ NEW - Database migration
├── install-auth-deps.bat    ✨ NEW - Dependency installer
└── server.js                🔄 UPDATED - Added auth routes
```

---

## 🎯 Next Steps

### Backend (Completed ✅)
- [x] User model with password hashing
- [x] JWT token generation/verification
- [x] Auth middleware
- [x] Auth routes (signup, login, profile, logout)
- [x] Protected notes routes
- [x] User-specific notes filtering
- [x] Database migration script

### Frontend (TODO 🔜)
- [ ] Signup page
- [ ] Login page
- [ ] Auth context/state management
- [ ] Protected routes
- [ ] Token storage (localStorage)
- [ ] Logout functionality
- [ ] Update API service to include auth headers
- [ ] User profile page (optional)

---

## 🐛 Troubleshooting

### "Cannot find module 'bcryptjs'"
Run: `npm install bcryptjs jsonwebtoken`

### "Table 'users' doesn't exist"
Run: `node setup-auth-database.js`

### "Invalid token" errors
- Check if token is included in Authorization header
- Ensure format is: `Bearer <token>`
- Token might be expired (7 days)

### Notes returning empty array
- Make sure you're using the token from login/signup
- Check if user_id was set when creating notes

---

## 🚀 Ready to Test!

1. ✅ Install dependencies: `install-auth-deps.bat`
2. ✅ Run migration: `node setup-auth-database.js`
3. ✅ Start server: `npm run dev`
4. 🧪 Test with Postman/cURL
5. 🎨 Build frontend authentication next!

---

**Backend authentication is complete! Ready for frontend integration.** 🎉
