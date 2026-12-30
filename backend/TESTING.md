# 🧪 Backend Testing Guide

## Overview

This document explains how to run unit tests for the Notes API authentication system.

---

## 📋 Test Coverage

### Authentication API Tests (`test/auth.test.js`)
- ✅ POST /api/auth/signup
  - Successful user registration
  - Validation errors (missing fields, invalid email, short password)
  - Duplicate email/username handling
- ✅ POST /api/auth/login
  - Successful login
  - Invalid credentials handling
  - Missing fields validation
- ✅ GET /api/auth/me
  - Get user profile with valid token
  - Unauthorized access without token
  - Invalid token handling
- ✅ POST /api/auth/logout
  - Successful logout
  - Unauthorized logout attempt
- ✅ Protected Routes
  - Creating notes with authentication
  - User-specific notes filtering
  - Unauthorized access prevention

### User Model Tests (`test/userModel.test.js`)
- ✅ User.create() - User creation with password hashing
- ✅ User.findByEmail() - Find user by email
- ✅ User.findByUsername() - Find user by username
- ✅ User.findById() - Find user by ID
- ✅ User.verifyPassword() - Password verification
- ✅ User.update() - Update user information
- ✅ User.updatePassword() - Update user password
- ✅ User.delete() - Delete user

### JWT Utility Tests (`test/jwt.test.js`)
- ✅ generateToken() - Token generation
- ✅ verifyToken() - Token verification
- ✅ decodeToken() - Token decoding
- ✅ Token expiration validation

---

## 🚀 Running Tests

### Prerequisites

1. **MySQL running** with test database access
2. **Dependencies installed**: `npm install`
3. **Test environment configured**: `test/.env.test`

### Setup Test Database

```bash
# Create test database and tables
node test/setup-test-db.js
```

Expected output:
```
✅ Test database created
✅ Tables created successfully
```

### Run All Tests

```bash
npm test
```

### Run Tests with Coverage

```bash
npm run test:coverage
```

This generates a coverage report showing:
- Statement coverage
- Branch coverage
- Function coverage
- Line coverage

### Run Specific Test File

```bash
# Auth tests only
npx mocha test/auth.test.js

# User model tests only
npx mocha test/userModel.test.js

# JWT tests only
npx mocha test/jwt.test.js
```

### Run Tests in Watch Mode

```bash
npx mocha --watch test/**/*.test.js
```

---

## 📊 Expected Test Results

```
Authentication API Tests
  POST /api/auth/signup
    ✓ should create a new user successfully
    ✓ should fail with missing fields
    ✓ should fail with invalid email format
    ✓ should fail with short password
    ✓ should fail with duplicate email
  POST /api/auth/login
    ✓ should login successfully with correct credentials
    ✓ should fail with incorrect password
    ✓ should fail with non-existent email
    ✓ should fail with missing credentials
  GET /api/auth/me
    ✓ should get current user profile with valid token
    ✓ should fail without token
    ✓ should fail with invalid token
  POST /api/auth/logout
    ✓ should logout successfully with valid token
    ✓ should fail logout without token
  Protected Notes Routes
    ✓ should create note with authentication
    ✓ should fail to create note without authentication
    ✓ should get only user-specific notes

User Model Tests
  User.create()
    ✓ should create a new user with hashed password
    ✓ should hash the password correctly
  User.findByEmail()
    ✓ should find user by email
    ✓ should return undefined for non-existent email
  User.findByUsername()
    ✓ should find user by username
    ✓ should return undefined for non-existent username
  User.findById()
    ✓ should find user by ID
    ✓ should return undefined for non-existent ID
  User.verifyPassword()
    ✓ should return true for correct password
    ✓ should return false for incorrect password
  User.update()
    ✓ should update user information
  User.updatePassword()
    ✓ should update user password
  User.delete()
    ✓ should delete user
    ✓ should return false for non-existent user

JWT Utility Tests
  generateToken()
    ✓ should generate a valid JWT token
    ✓ should generate different tokens for different payloads
  verifyToken()
    ✓ should verify a valid token
    ✓ should throw error for invalid token
    ✓ should throw error for malformed token
    ✓ should throw error for empty token
  decodeToken()
    ✓ should decode token without verification
    ✓ should return null for invalid token
  Token Expiration
    ✓ should include expiration time in token
    ✓ should have correct expiration time (7 days)

42 passing (2s)
```

---

## 🔧 Troubleshooting

### "Cannot connect to test database"

**Solution:**
1. Make sure MySQL is running
2. Check credentials in `test/.env.test`
3. Create test database manually:
```sql
CREATE DATABASE notes_db_test;
```

### "Table doesn't exist" errors

**Solution:**
```bash
node test/setup-test-db.js
```

### Tests timing out

**Solution:**
- Increase timeout in `.mocharc.json`
- Check database connection
- Make sure no other tests are running

### "Port already in use"

**Solution:**
- Tests use `NODE_ENV=test` which prevents server from starting
- If still issues, check that no other process is using the test port

---

## 📝 Writing New Tests

### Test Structure

```javascript
const { expect } = require('chai');
const request = require('supertest');
const app = require('../server');

describe('Feature Name', () => {
  // Setup before tests
  before(async () => {
    // Initialize test data
  });

  // Cleanup after tests
  after(async () => {
    // Clean up test data
  });

  describe('Specific Functionality', () => {
    it('should do something specific', (done) => {
      request(app)
        .post('/api/endpoint')
        .send({ data: 'value' })
        .expect(200)
        .end((err, res) => {
          if (err) return done(err);
          
          expect(res.body).to.have.property('success', true);
          
          done();
        });
    });
  });
});
```

### Best Practices

1. **Clean up test data** - Always clean up after tests
2. **Use unique test data** - Avoid conflicts with other tests
3. **Test both success and failure** - Cover edge cases
4. **Use descriptive names** - Test names should explain what they test
5. **Keep tests independent** - Tests should not depend on each other
6. **Mock external dependencies** - Don't rely on external services

---

## 📚 Testing Tools

- **Mocha** - Test framework
- **Chai** - Assertion library
- **Supertest** - HTTP assertion library
- **NYC** - Code coverage tool

---

## ✅ CI/CD Integration

Add to your CI pipeline:

```yaml
# Example GitHub Actions
test:
  runs-on: ubuntu-latest
  steps:
    - uses: actions/checkout@v2
    - name: Setup Node.js
      uses: actions/setup-node@v2
    - name: Install dependencies
      run: npm install
    - name: Setup test database
      run: node test/setup-test-db.js
    - name: Run tests
      run: npm test
    - name: Generate coverage
      run: npm run test:coverage
```

---

## 🎯 Test Goals

- **Coverage**: Aim for >80% code coverage
- **Speed**: Tests should run in <5 seconds
- **Reliability**: Tests should be deterministic
- **Maintainability**: Easy to understand and modify

---

**Happy Testing!** 🧪✅
