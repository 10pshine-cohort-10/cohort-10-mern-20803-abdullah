# 🗄️ Start MySQL Server

## ❌ Error You're Seeing

```
[ERROR] Database connection failed
code: "ECONNREFUSED"
[ERROR] Database connection was refused.
```

**This means: MySQL Server is NOT running!**

---

## ✅ Solution: Start MySQL

### Method 1: Using Services (Windows) ⭐ EASIEST

1. Press `Win + R` (opens Run dialog)
2. Type: `services.msc`
3. Press Enter
4. Find **"MySQL"** or **"MySQL80"** in the list
5. Right-click → **Start**
6. Status should change to "Running"

### Method 2: Using Command Prompt

```bash
# Run as Administrator
net start MySQL80

# Or if your service is named differently:
net start MySQL
```

### Method 3: Using MySQL Workbench

1. Open MySQL Workbench
2. Try to connect to your local instance
3. If it says "Can't connect", MySQL is not running
4. Use Method 1 or 2 above to start it

### Method 4: Using Task Manager

1. Open Task Manager (`Ctrl + Shift + Esc`)
2. Go to "Services" tab
3. Find "MySQL80" or "MySQL"
4. Right-click → Start

---

## 🧪 Verify MySQL is Running

### Test 1: Check Service Status
```bash
sc query MySQL80
```
Should show: `STATE: 4 RUNNING`

### Test 2: Try to Connect
```bash
mysql -u root -p
# Enter password: Abdullah@123
```

If you can connect, MySQL is running! ✅

### Test 3: Check Backend Logs
After starting MySQL, your backend should show:
```
[INFO] Database connected successfully
[INFO] Server is running on port 5001
```

---

## 🔄 After Starting MySQL

**Your backend will automatically reconnect!**

Watch your backend terminal - you should see the error disappear.

Then try signup again:
1. Go to `http://localhost:3000/signup`
2. Fill form
3. Click "Sign Up"
4. ✅ Should work now!

---

## 💡 Pro Tip: Auto-Start MySQL

To avoid this in the future, set MySQL to start automatically:

1. Open `services.msc`
2. Find "MySQL80"
3. Right-click → Properties
4. Change "Startup type" to **"Automatic"**
5. Click OK

Now MySQL will start automatically when Windows starts!

---

## 🆘 Still Can't Start MySQL?

### Error: "Service not found"
Check which MySQL service you have:
```bash
sc query type= service state= all | findstr MySQL
```

### Error: "Access denied"
Run Command Prompt as Administrator:
1. Search "cmd" in Start Menu
2. Right-click → Run as administrator
3. Try `net start MySQL80` again

### MySQL Not Installed?
If MySQL is not installed:
1. Download from: https://dev.mysql.com/downloads/installer/
2. Install MySQL 8.0
3. During setup, set root password: `Abdullah@123`
4. Start the service

---

## ✅ Quick Fix Summary

1. **Start MySQL Service:**
   - Press `Win + R`
   - Type `services.msc`
   - Find "MySQL80" → Start

2. **Check Backend Terminal:**
   - Should show "Database connected successfully"

3. **Try Signup:**
   - Go to signup page
   - Create account
   - Should work! ✅

---

**Most common cause: MySQL service is stopped after computer restart!**

Just start the service and everything will work! 🚀
