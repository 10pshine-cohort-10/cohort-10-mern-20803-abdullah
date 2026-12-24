# 🔧 Troubleshooting - 500 Error on Signup

## ❌ Error You're Seeing

```
Failed to load resource: the server responded with a status of 500 (Internal Server Error)
POST http://localhost:5001/api/auth/signup
```

---

## 🎯 Quick Fix (Try These in Order)

### Fix 1: Restart Backend Server ⚡

**The backend needs to load the new authentication code!**

1. **Stop the current backend** (if running):
   - Go to backend terminal
   - Press `Ctrl + C`

2. **Restart backend**:
   ```bash
   cd backend
   npm run dev
   ```

3. **Check for errors** in the terminal output

---

### Fix 2: Check Backend Terminal Output

Look at your backend terminal and check for errors like:

#### Common Error Messages:

**❌ "Cannot find module 'bcryptjs'"**
```bash
Solution:
cd backend
npm install bcryptjs jsonwebtoken
npm run dev
```

**❌ "Table 'users' doesn't exist"**
```bash
Solution:
cd backend
node setup-auth-database.js
npm run dev
```

**❌ "listen EADDRINUSE: address already in use :::5001"**
```bash
Solution: Kill the process or use different port
# Option 1: Kill process
taskkill /F /PID <process-id>

# Option 2: Change port in backend/.env
PORT=5002
```

**❌ "Cannot connect to MySQL"**
```bash
Solution: Check MySQL is running
# Windows: Check Services for MySQL
# Or open MySQL Workbench and try to connect
```

---

### Fix 3: Verify Setup Checklist

Run these commands to ensure everything is set up:

```bash
cd backend

# 1. Install dependencies
npm install

# 2. Run database migration
node setup-auth-database.js

# 3. Start server
npm run dev
```

**Expected Output:**
```
[INFO] Server is running on port 5001
[INFO] Environment: development
```

---

### Fix 4: Check .env Configuration

Open `backend/.env` and verify:

```env
PORT=5001
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=Abdullah@123
DB_NAME=notes_db
JWT_SECRET=notes-app-super-secret-jwt-key-20803-abdullah-change-in-production
JWT_EXPIRES_IN=7d
```

---

### Fix 5: Test Backend Directly

Test if backend is responding:

```bash
# Open new terminal
curl http://localhost:5001/api/notes

# Expected: 401 Unauthorized (this is good! means server is running)
# If connection refused: backend not running
```

---

### Fix 6: Check MySQL Database

```bash
mysql -u root -p
# Enter password: Abdullah@123

USE notes_db;
SHOW TABLES;

# Should show:
# - notes
# - users
```

If `users` table doesn't exist:
```bash
cd backend
node setup-auth-database.js
```

---

### Fix 7: Full Reset (Nuclear Option)

If nothing works, do a complete reset:

```bash
# Stop backend (Ctrl+C)

cd backend

# 1. Clean install dependencies
rmdir /s /q node_modules
del package-lock.json
npm install

# 2. Reset database
node setup-auth-database.js

# 3. Restart server
npm run dev
```

---

## 🧪 Testing After Fix

### Test 1: Backend Health Check
```bash
curl http://localhost:5001/api/notes
```
**Expected:** `{"error":"Unauthorized","message":"No token provided"}`  
**This is GOOD! Server is running!**

### Test 2: Try Signup Again
1. Go to `http://localhost:3000/signup`
2. Fill form
3. Click "Sign Up"
4. Should work now! ✅

---

## 📋 Diagnostic Checklist

Before asking for help, check:

- [ ] Backend terminal shows "Server is running on port 5001"
- [ ] No error messages in backend terminal
- [ ] MySQL is running (check Task Manager or Services)
- [ ] `users` table exists (run `SHOW TABLES` in MySQL)
- [ ] Dependencies installed (bcryptjs, jsonwebtoken)
- [ ] `.env` file has JWT_SECRET
- [ ] Port 5001 is not in use by another process
- [ ] Frontend shows correct port (5001) in network tab

---

## 🔍 How to Check Backend Logs

When you try to signup, watch the backend terminal. You should see:

✅ **Success:**
```
[INFO] POST /api/auth/signup
[INFO] User registered successfully
```

❌ **Error:**
```
[ERROR] Error in signup controller: <error details>
```

**Copy the error message and check against solutions above!**

---

## 💡 Most Common Cause

**90% of the time it's one of these:**

1. ⚠️ **Backend not restarted after adding auth code**
   - Solution: Restart backend (`Ctrl+C`, then `npm run dev`)

2. ⚠️ **Database migration not run**
   - Solution: Run `node setup-auth-database.js`

3. ⚠️ **Dependencies not installed**
   - Solution: Run `npm install bcryptjs jsonwebtoken`

---

## 🆘 Still Not Working?

### Share These Details:

1. **Backend terminal output** (copy last 20 lines)
2. **Frontend browser console** (the full error)
3. **Result of these commands:**
   ```bash
   cd backend
   npm list bcryptjs jsonwebtoken
   node -e "console.log(require('./models/User'))"
   ```

---

## ✅ Quick Restart Script

I created `RESTART_SERVERS.bat` for you!

Just run:
```bash
RESTART_SERVERS.bat
```

This will:
1. Install dependencies
2. Run database migration
3. Start backend server

---

**Most likely fix: Just restart your backend server!** 🚀

```bash
cd backend
npm run dev
```

Then try signup again!
