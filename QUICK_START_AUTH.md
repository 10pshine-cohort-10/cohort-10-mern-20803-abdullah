# 🚀 Quick Start - Test Authentication

## ⚡ 3 Commands to Get Started

### 1. Install Dependencies
```bash
cd backend
install-auth-deps.bat
```

### 2. Setup Database
```bash
node setup-auth-database.js
```

### 3. Start Server
```bash
npm run dev
```

---

## 🧪 Test with Postman (Recommended)

### Step 1: Signup a New User

**POST** `http://localhost:5000/api/auth/signup`

**Body (JSON):**
```json
{
  "username": "abdullah",
  "email": "abdullah@test.com",
  "password": "password123"
}
```

**Expected Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 1,
      "username": "abdullah",
      "email": "abdullah@test.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Step 2: Copy the Token

Copy the entire token value from the response (the long string starting with "eyJ...")

### Step 3: Create a Note

**POST** `http://localhost:5000/api/notes`

**Headers:**
```
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "title": "My First Authenticated Note",
  "content": "This note belongs to me only!"
}
```

### Step 4: Get Your Notes

**GET** `http://localhost:5000/api/notes`

**Headers:**
```
Authorization: Bearer YOUR_TOKEN_HERE
```

### Step 5: Try Without Token (Should Fail)

**GET** `http://localhost:5000/api/notes`

**Don't include Authorization header**

**Expected Response (401):**
```json
{
  "error": "Unauthorized",
  "message": "No token provided"
}
```

---

## 🎯 What to Test

### ✅ Authentication Works
- [x] Signup creates new user
- [x] Login returns token
- [x] Token is required for notes endpoints
- [x] Invalid token returns 401

### ✅ User-Specific Notes
- [x] User A can only see their own notes
- [x] User B cannot see User A's notes
- [x] Creating note auto-assigns to logged-in user

### ✅ Authorization
- [x] Cannot edit someone else's note (403 Forbidden)
- [x] Cannot delete someone else's note (403 Forbidden)
- [x] Cannot view someone else's note (403 Forbidden)

---

## 💡 Tips

1. **Save the token** - You'll need it for all subsequent requests
2. **Test with 2 users** - Create two accounts and verify isolation
3. **Check the logs** - Server logs show all auth events
4. **Use Postman Collections** - Save your requests for quick testing

---

## 🐛 Common Issues

### "Cannot find module 'bcryptjs'"
**Solution:** Run `install-auth-deps.bat` in backend folder

### "Table 'users' doesn't exist"
**Solution:** Run `node setup-auth-database.js`

### "Invalid token"
**Solution:** 
- Make sure you're using `Bearer <token>` format
- Check if token was copied completely
- Token expires after 7 days

### "403 Forbidden" when accessing note
**Solution:** That note belongs to another user. You can only access your own notes.

---

## 📝 Backend Auth Checklist

Before moving to frontend:

- [ ] Dependencies installed (`install-auth-deps.bat`)
- [ ] Database migrated (`setup-auth-database.js`)
- [ ] Server starts without errors
- [ ] Can signup new user
- [ ] Can login existing user
- [ ] Can create note with token
- [ ] Can get own notes
- [ ] Cannot access notes without token
- [ ] Cannot access other user's notes

---

## 🎉 Once Backend Testing is Done

**Next:** Build frontend authentication!

1. Signup page
2. Login page
3. Auth context
4. Protected routes
5. Token storage
6. Logout functionality

---

**Ready to test? Run the 3 commands above and test with Postman!** 🚀
