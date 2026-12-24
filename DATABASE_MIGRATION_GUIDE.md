# 🗄️ Database Migration Guide - Authentication

## 🎯 What Changes Are Being Made?

### 1. Create `users` Table
This new table stores user accounts with encrypted passwords.

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### 2. Update `notes` Table
Add `user_id` column to link notes to users.

```sql
ALTER TABLE notes 
  ADD COLUMN user_id INT,
  ADD FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;
```

**What CASCADE means:** When a user is deleted, all their notes are automatically deleted too.

---

## ✅ Method 1: Automated Script (EASIEST)

### Run this single command:

```bash
cd backend
node setup-auth-database.js
```

### Expected Output:
```
Connected to MySQL server
Using database 'notes_db'
Table "users" created or already exists
Added user_id column to notes table
✅ Authentication database setup completed successfully!
Database setup finished
```

---

## 🛠️ Method 2: MySQL Workbench (GUI)

### Step 1: Open MySQL Workbench
1. Launch MySQL Workbench
2. Connect to your local MySQL server
3. Click on `notes_db` database

### Step 2: Open SQL Editor
Click the SQL editor icon or press `Ctrl+Enter`

### Step 3: Run SQL Commands

**Copy and paste these commands one by one:**

```sql
-- Step 1: Create users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Step 2: Check if user_id column already exists
SELECT COLUMN_NAME 
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_SCHEMA = 'notes_db' 
  AND TABLE_NAME = 'notes' 
  AND COLUMN_NAME = 'user_id';

-- Step 3: Add user_id column to notes table (only if it doesn't exist)
-- If the query above returned no rows, run this:
ALTER TABLE notes 
  ADD COLUMN user_id INT,
  ADD INDEX idx_user_id (user_id),
  ADD FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;

-- Step 4: Verify tables
DESCRIBE users;
DESCRIBE notes;

-- Step 5: Check relationships
SELECT 
  TABLE_NAME,
  COLUMN_NAME,
  CONSTRAINT_NAME,
  REFERENCED_TABLE_NAME,
  REFERENCED_COLUMN_NAME
FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE
WHERE TABLE_SCHEMA = 'notes_db' 
  AND TABLE_NAME = 'notes' 
  AND REFERENCED_TABLE_NAME = 'users';
```

### Step 4: Execute
Click the ⚡ lightning bolt icon to execute

---

## 💻 Method 3: MySQL Command Line

### Step 1: Open Command Prompt

```bash
mysql -u root -p
```

Enter password: `Abdullah@123`

### Step 2: Select Database

```sql
USE notes_db;
```

### Step 3: Create users table

```sql
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

### Step 4: Update notes table

```sql
ALTER TABLE notes 
  ADD COLUMN user_id INT,
  ADD INDEX idx_user_id (user_id),
  ADD FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;
```

### Step 5: Verify

```sql
SHOW TABLES;
DESCRIBE users;
DESCRIBE notes;
```

Expected output for `notes` table should show:
- id
- title
- content
- created_at
- updated_at
- **user_id** ← NEW!

---

## ✅ Verify Migration Was Successful

### Check Tables Exist

```sql
SHOW TABLES;
```

Should show:
- notes
- users

### Check users Table Structure

```sql
DESCRIBE users;
```

Should show columns:
- id
- username
- email
- password_hash
- created_at
- updated_at

### Check notes Table Structure

```sql
DESCRIBE notes;
```

Should show columns:
- id
- title
- content
- created_at
- updated_at
- **user_id** ← This is NEW!

### Check Foreign Key

```sql
SELECT 
  CONSTRAINT_NAME, 
  TABLE_NAME, 
  COLUMN_NAME, 
  REFERENCED_TABLE_NAME, 
  REFERENCED_COLUMN_NAME 
FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE 
WHERE TABLE_SCHEMA = 'notes_db' 
  AND REFERENCED_TABLE_NAME = 'users';
```

Should show foreign key relationship: `notes.user_id` → `users.id`

---

## 🐛 Troubleshooting

### Error: "Table 'users' already exists"
✅ **This is fine!** It means the table was created previously. The script uses `IF NOT EXISTS` so it won't break.

### Error: "Duplicate column name 'user_id'"
✅ **This is fine!** It means the column was already added. The migration script checks for this.

### Error: "Cannot add foreign key constraint"
❌ **Problem:** There might be existing notes with no user_id.

**Solution:**
```sql
-- Check for notes without user_id
SELECT COUNT(*) FROM notes WHERE user_id IS NULL;

-- If you have notes without user_id, you can either:
-- Option A: Delete them (if test data)
DELETE FROM notes WHERE user_id IS NULL;

-- Option B: Create a default user and assign
INSERT INTO users (username, email, password_hash) 
VALUES ('admin', 'admin@test.com', '$2a$10$DUMMY_HASH');

UPDATE notes SET user_id = 1 WHERE user_id IS NULL;
```

### Error: "Access denied"
❌ **Problem:** Wrong MySQL password or user doesn't have permissions.

**Solution:**
- Check password in `.env` file
- Make sure MySQL is running
- Verify credentials in MySQL Workbench

---

## 🔍 What Data Changes?

### Before Migration:
```
notes table:
+----+-------+---------+------------+------------+
| id | title | content | created_at | updated_at |
+----+-------+---------+------------+------------+
| 1  | Note1 | ...     | ...        | ...        |
+----+-------+---------+------------+------------+
```

### After Migration:
```
users table:
+----+----------+------------------+---------------+------------+------------+
| id | username | email            | password_hash | created_at | updated_at |
+----+----------+------------------+---------------+------------+------------+
| 1  | abdullah | abdullah@test.com| $2a$10$...   | ...        | ...        |
+----+----------+------------------+---------------+------------+------------+

notes table:
+----+-------+---------+------------+------------+---------+
| id | title | content | created_at | updated_at | user_id |
+----+-------+---------+------------+------------+---------+
| 1  | Note1 | ...     | ...        | ...        | 1       |
+----+-------+---------+------------+------------+---------+
```

---

## ⚡ Quick Summary

**Recommended:** Use the automated script!

```bash
cd backend
node setup-auth-database.js
```

**Alternative:** Run SQL manually in MySQL Workbench or command line.

---

## 📋 Checklist

Before running migration:
- [ ] MySQL server is running
- [ ] You can connect to MySQL
- [ ] Database `notes_db` exists
- [ ] You have credentials (root/Abdullah@123)

After running migration:
- [ ] No error messages
- [ ] `users` table exists
- [ ] `notes` table has `user_id` column
- [ ] Foreign key relationship exists
- [ ] Server starts without errors

---

**Ready to run the migration? Use the automated script!** 🚀

```bash
cd backend
node setup-auth-database.js
```
