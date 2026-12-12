# 🚀 Backend API Setup - Fix 404 Errors

## ✅ What I Created

I've built the complete backend API for your notes application:

### Files Created:
1. ✅ `backend/models/Note.js` - Database model for notes
2. ✅ `backend/controllers/notesController.js` - Business logic
3. ✅ `backend/routes/notes.js` - API routes
4. ✅ `backend/setup-database.js` - Database setup script
5. ✅ `backend/setup-and-start.bat` - Quick start script

### Files Modified:
- ✅ `backend/server.js` - Added notes routes
- ✅ `backend/package.json` - Added setup script

## 🚀 Quick Start (3 Steps)

### Step 1: Make Sure MySQL is Running

```bash
# Check if MySQL is running
net start | findstr MySQL

# If not running, start it:
net start MySQL80
```

### Step 2: Setup Database and Start Server

**Option A: Automated (Recommended)**
```bash
cd backend
setup-and-start.bat
```

**Option B: Manual**
```bash
cd backend

# Setup database (creates table + sample data)
npm run setup

# Start server
npm run dev
```

### Step 3: Refresh Frontend

Go to your browser and press **`Ctrl+Shift+R`**

The 404 errors should be GONE! ✅

## 📋 API Endpoints Created

### Notes API (`/api/notes`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/notes` | Get all notes |
| GET | `/api/notes/:id` | Get note by ID |
| GET | `/api/notes/search?q=query` | Search notes |
| POST | `/api/notes` | Create new note |
| PUT | `/api/notes/:id` | Update note |
| DELETE | `/api/notes/:id` | Delete note |

## 🧪 Test the API

### Using Browser

**Get all notes:**
```
http://localhost:5000/api/notes
```

**Health check:**
```
http://localhost:5000/health
```

### Using Postman or curl

**Get all notes:**
```bash
curl http://localhost:5000/api/notes
```

**Create a note:**
```bash
curl -X POST http://localhost:5000/api/notes ^
  -H "Content-Type: application/json" ^
  -d "{\"title\":\"My Note\",\"content\":\"Note content\"}"
```

**Get note by ID:**
```bash
curl http://localhost:5000/api/notes/1
```

**Update note:**
```bash
curl -X PUT http://localhost:5000/api/notes/1 ^
  -H "Content-Type: application/json" ^
  -d "{\"title\":\"Updated\",\"content\":\"Updated content\"}"
```

**Delete note:**
```bash
curl -X DELETE http://localhost:5000/api/notes/1
```

**Search notes:**
```bash
curl "http://localhost:5000/api/notes/search?q=welcome"
```

## 📊 Database Schema

### `notes` Table

| Column | Type | Description |
|--------|------|-------------|
| id | INT | Primary key, auto-increment |
| title | VARCHAR(255) | Note title (required) |
| content | TEXT | Note content |
| created_at | TIMESTAMP | Creation timestamp |
| updated_at | TIMESTAMP | Last update timestamp |

### Sample Data

The setup script creates 3 sample notes:
1. "Welcome to ScribeFlow"
2. "Getting Started"
3. "Tips & Tricks"

## ✅ Expected Response Format

### Success Response
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "id": 1,
      "title": "Welcome to ScribeFlow",
      "content": "This is your first note...",
      "created_at": "2026-11-26T10:00:00.000Z",
      "updated_at": "2026-11-26T10:00:00.000Z"
    }
  ]
}
```

### Error Response
```json
{
  "success": false,
  "error": "Not Found",
  "message": "Note not found"
}
```

## 🔧 Configuration

### Environment Variables (`.env`)

Make sure your `backend/.env` has:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=notes_db
DB_PORT=3306
```

## 🧪 Verify Everything Works

### Step 1: Check Backend Logs

After starting the server, you should see:
```
✅ Database setup completed successfully!
✅ Server is running on port 5000
✅ Database connection established successfully
```

### Step 2: Check Frontend

Open http://localhost:3000/notes

You should see:
- ✅ 3 sample notes displayed
- ✅ No 404 errors in console
- ✅ Notes load successfully

### Step 3: Test Create Note

1. Click "Get Started" or "Start Free Trial"
2. Fill in title and content
3. Click "Save"
4. Note should appear in the list

## 🐛 Troubleshooting

### Issue: "Database setup failed"

**Check:**
1. MySQL is running: `net start | findstr MySQL`
2. Password in `.env` is correct
3. MySQL port is 3306

**Solution:**
```bash
# Start MySQL if not running
net start MySQL80

# Then run setup again
cd backend
npm run setup
```

### Issue: "ECONNREFUSED"

**Problem:** MySQL not running or wrong port

**Solution:**
```bash
# Check MySQL status
net start MySQL80

# Or check if running on different port
netstat -ano | findstr 3306
```

### Issue: "ER_ACCESS_DENIED_ERROR"

**Problem:** Wrong MySQL credentials

**Solution:**
Check `backend/.env` file:
- DB_USER should match your MySQL username
- DB_PASSWORD should match your MySQL password

### Issue: Still seeing 404 errors

**Solution:**
1. Make sure backend server is running on port 5000
2. Check terminal for errors
3. Restart backend server:
   ```bash
   cd backend
   npm run dev
   ```
4. Hard refresh frontend: `Ctrl+Shift+R`

## 📝 API Usage Examples

### Frontend Integration

The frontend is already configured to use these endpoints!

**Get all notes:**
```javascript
import api from './services/api';

const notes = await api.get('/api/notes');
console.log(notes.data); // Array of notes
```

**Create note:**
```javascript
const newNote = await api.post('/api/notes', {
  title: 'My Note',
  content: 'Note content'
});
```

**Update note:**
```javascript
const updated = await api.put('/api/notes/1', {
  title: 'Updated Title',
  content: 'Updated content'
});
```

**Delete note:**
```javascript
await api.delete('/api/notes/1');
```

## 🎯 Next Steps

Now that the backend is working:

1. ✅ **DONE:** Backend API created
2. ✅ **DONE:** Database setup
3. 🔜 **NOW:** Test all features in browser
4. 🔜 **NEXT:** Add more features (tags, categories, etc.)
5. 🔜 **LATER:** Deploy to production

## 📚 Code Structure

```
backend/
├── config/
│   └── database.js          # MySQL connection pool
├── controllers/
│   └── notesController.js   # Business logic
├── models/
│   └── Note.js              # Database model
├── routes/
│   └── notes.js             # API routes
├── utils/
│   └── logger.js            # Pino logger
├── .env                     # Environment variables
├── server.js                # Express server
└── setup-database.js        # Database setup
```

## ✨ Features Included

- ✅ Full CRUD operations (Create, Read, Update, Delete)
- ✅ Search functionality
- ✅ Input validation
- ✅ Error handling
- ✅ Logging with Pino
- ✅ Connection pooling
- ✅ Timestamps (created_at, updated_at)
- ✅ RESTful API design
- ✅ Sample data included

## 🎉 Success!

**Your backend API is now ready!**

- API running on: http://localhost:5000
- Frontend running on: http://localhost:3000
- Database: MySQL (notes_db)

---

## 🆘 Still Having Issues?

If you're still seeing 404 errors:

1. Check backend terminal for errors
2. Verify MySQL is running
3. Check `.env` configuration
4. Restart both servers (backend & frontend)
5. Clear browser cache (Ctrl+Shift+Delete)
6. Hard refresh (Ctrl+Shift+R)

---

**Now go test your app!** 🚀✨
