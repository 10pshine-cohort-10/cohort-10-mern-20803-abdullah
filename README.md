# 📝 Notes Application - Full-Stack MERN Project

**10P SHINE Cohort 10** - MERN Stack Assignment for Abdullah Tariq

A full-stack notes application built with MongoDB/MySQL, Express.js, React.js, and Node.js (MERN stack) following professional development practices and industry standards.

---

## 🚀 Tech Stack

### **Backend**
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MySQL
- **Logging:** Pino (with pretty printing)
- **Testing:** Mocha & Chai
- **API Testing:** chai-http

### **Frontend**
- **Framework:** React.js 18.x
- **HTTP Client:** Axios
- **Routing:** React Router DOM
- **Testing:** Jest & React Testing Library

### **Code Quality & DevOps**
- **Linting:** ESLint
- **Formatting:** Prettier
- **Quality Analysis:** SonarQube
- **Version Control:** Git & GitHub
- **Coverage:** NYC (Istanbul)

---

## 📁 Project Structure

```
cohort-10-mern-20803-abdullah/
├── backend/                    # Backend API server
│   ├── config/                 # Configuration files
│   │   └── database.js         # MySQL connection pool
│   ├── controllers/            # Request handlers
│   ├── middleware/             # Custom middleware
│   ├── models/                 # Database models
│   ├── routes/                 # API routes
│   ├── test/                   # Mocha/Chai tests
│   │   └── server.test.js      # Server tests
│   ├── utils/                  # Utility functions
│   │   └── logger.js           # Pino logger configuration
│   ├── .env.example            # Environment variables template
│   ├── .eslintrc.json          # Backend ESLint config
│   ├── .mocharc.json           # Mocha configuration
│   ├── package.json            # Backend dependencies
│   └── server.js               # Express server entry point
│
├── frontend/                   # React frontend
│   ├── public/                 # Static files
│   │   ├── index.html          # HTML template
│   │   └── robots.txt          # SEO configuration
│   ├── src/                    # Source code
│   │   ├── services/           # API services
│   │   │   └── api.js          # Axios configuration
│   │   ├── App.js              # Main App component
│   │   ├── App.css             # App styles
│   │   ├── App.test.js         # Jest tests
│   │   ├── index.js            # React entry point
│   │   ├── index.css           # Global styles
│   │   └── setupTests.js       # Jest configuration
│   ├── .env.example            # Frontend env template
│   ├── .eslintrc.json          # Frontend ESLint config
│   ├── package.json            # Frontend dependencies
│   └── README.md               # Frontend documentation
│
├── .coderabbit.yaml            # CodeRabbit AI review config
├── .eslintrc.json              # Root ESLint config
├── .gitignore                  # Git ignore rules
├── .prettierrc                 # Prettier formatting config
├── .prettierignore             # Prettier ignore rules
├── sonar-project.properties    # SonarQube configuration
└── README.md                   # This file
```

---

## 🔧 Installation & Setup

### **Prerequisites**
- Node.js (v16.x or higher)
- npm (v8.x or higher)
- MySQL (v8.x or higher)
- Git

### **1. Clone the Repository**
```bash
git clone https://github.com/10pshine-cohort-10/cohort-10-mern-20803-abdullah.git
cd cohort-10-mern-20803-abdullah
```

### **2. Backend Setup**

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file from template
copy .env.example .env
# Edit .env with your MySQL credentials

# Start the backend server
npm run dev        # Development mode with nodemon
# OR
npm start          # Production mode
```

**Backend runs on:** `http://localhost:5000`

### **3. Frontend Setup**

```bash
# Navigate to frontend directory (from root)
cd frontend

# Install dependencies
npm install

# Create .env file from template
copy .env.example .env
# Configure REACT_APP_API_URL if needed

# Start the React app
npm start
```

**Frontend runs on:** `http://localhost:3000`

### **4. Database Setup**

```sql
-- Create database
CREATE DATABASE notes_db;

-- Use the database
USE notes_db;

-- Create notes table (example schema - customize as needed)
CREATE TABLE notes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

---

## 🧪 Testing

### **Backend Tests**
```bash
cd backend

# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Watch mode
npx mocha --watch
```

### **Frontend Tests**
```bash
cd frontend

# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Watch mode
npm run test:watch
```

---

## 📋 Available Scripts

### **Backend**
| Command | Description |
|---------|-------------|
| `npm start` | Start server in production mode |
| `npm run dev` | Start server with nodemon (auto-reload) |
| `npm test` | Run Mocha/Chai tests |
| `npm run test:coverage` | Run tests with coverage report |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint errors automatically |

### **Frontend**
| Command | Description |
|---------|-------------|
| `npm start` | Start React development server |
| `npm run build` | Build production bundle |
| `npm test` | Run Jest tests (single run) |
| `npm run test:watch` | Run Jest in watch mode |
| `npm run test:coverage` | Run tests with coverage |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint errors automatically |

---

## 🌿 Git Branching Strategy (10P SHINE)

This project follows the **10P SHINE Branching Strategy**:

### **Main Branches**
- `main` - Production-ready code
- `develop` - Latest development changes (integration branch)

### **Feature Branches**
- Frontend: `feature/frontend/<feature-name>`
- Backend: `feature/backend/<feature-name>`

**Example:**
```bash
git checkout develop
git pull origin develop
git checkout -b feature/backend/user-authentication
```

### **Bugfix Branches**
- Frontend: `bugfix/frontend/<bug-description>`
- Backend: `bugfix/backend/<bug-description>`

**Example:**
```bash
git checkout develop
git checkout -b bugfix/frontend/fix-css-layout
```

### **Workflow**
1. Create feature branch from `develop`
2. Commit changes with clear messages
3. Push to remote branch
4. Create Pull Request to `develop`
5. Require at least one peer review
6. Merge after approval

---

## 📊 Code Quality

### **ESLint**
```bash
# Check all files
npm run lint

# Auto-fix issues
npm run lint:fix
```

### **Prettier**
```bash
# Format all files
npx prettier --write .

# Check formatting
npx prettier --check .
```

### **SonarQube**
```bash
# Run SonarQube analysis (requires SonarQube server)
sonar-scanner
```

---

## 🔐 Environment Variables

### **Backend (.env)**
```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=notes_db
LOG_LEVEL=info
```

### **Frontend (.env)**
```env
REACT_APP_API_URL=http://localhost:5000
NODE_ENV=development
```

---

## 🚦 API Endpoints

### **Health Check**
- **GET** `/health` - Check if API is running

**Response:**
```json
{
  "status": "OK",
  "message": "Notes API is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### **Notes API** (Coming Soon)
- **GET** `/api/notes` - Get all notes
- **GET** `/api/notes/:id` - Get note by ID
- **POST** `/api/notes` - Create new note
- **PUT** `/api/notes/:id` - Update note
- **DELETE** `/api/notes/:id` - Delete note

---

## 👨‍💻 Development Guidelines

### **Commit Messages**
Use clear, descriptive commit messages:
```bash
git commit -m "feat: add user authentication endpoint"
git commit -m "fix: resolve database connection issue"
git commit -m "docs: update API documentation"
```

### **Code Style**
- Follow ESLint rules
- Use Prettier for formatting
- Write meaningful variable names
- Add comments for complex logic
- Write tests for new features

### **Pull Requests**
- Include description of changes
- Reference related issues
- Ensure all tests pass
- Get at least one peer review

---

## 🐛 Troubleshooting

### **Backend won't start**
- Check MySQL is running
- Verify database credentials in `.env`
- Ensure port 5000 is not in use

### **Frontend can't connect to backend**
- Verify backend is running on port 5000
- Check `REACT_APP_API_URL` in frontend `.env`
- Check CORS configuration in backend

### **Database connection errors**
- Verify MySQL service is running
- Check database name exists
- Confirm credentials are correct
- Check firewall settings

---

## 📚 Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [Pino Logger](https://getpino.io/)
- [Mocha Testing](https://mochajs.org/)
- [Jest Testing](https://jestjs.io/)

---

## 📝 License

This project is part of the 10P SHINE Cohort 10 internship program.

---

## 👤 Author

**Abdullah Tariq**  
10P SHINE Cohort 10 - MERN Stack Intern

---

## 🙏 Acknowledgments

- 10Pearls SHINE Program
- Cohort 10 Mentors and Peers