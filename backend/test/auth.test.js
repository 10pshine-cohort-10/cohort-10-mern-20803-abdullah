const { expect } = require('chai');
const request = require('supertest');
const app = require('../server');
const { promisePool } = require('../config/database');

describe('Authentication API Tests', () => {
  let authToken;
  let testUserId;

  // Clean up before tests
  before(async () => {
    // Delete test user if exists
    await promisePool.query('DELETE FROM users WHERE email = ?', ['test@example.com']);
  });

  // Clean up after tests
  after(async () => {
    // Delete test user and their notes
    if (testUserId) {
      await promisePool.query('DELETE FROM notes WHERE user_id = ?', [testUserId]);
      await promisePool.query('DELETE FROM users WHERE id = ?', [testUserId]);
    }
  });

  describe('POST /api/auth/signup', () => {
    it('should create a new user successfully', (done) => {
      request(app)
        .post('/api/auth/signup')
        .send({
          username: 'testuser',
          email: 'test@example.com',
          password: 'password123'
        })
        .expect(201)
        .end((err, res) => {
          if (err) return done(err);
          
          expect(res.body).to.have.property('success', true);
          expect(res.body).to.have.property('message', 'User registered successfully');
          expect(res.body.data).to.have.property('user');
          expect(res.body.data).to.have.property('token');
          expect(res.body.data.user).to.have.property('username', 'testuser');
          expect(res.body.data.user).to.have.property('email', 'test@example.com');
          expect(res.body.data.user).to.not.have.property('password_hash');
          
          // Save token and userId for other tests
          authToken = res.body.data.token;
          testUserId = res.body.data.user.id;
          
          done();
        });
    });

    it('should fail with missing fields', (done) => {
      request(app)
        .post('/api/auth/signup')
        .send({
          username: 'testuser2'
          // Missing email and password
        })
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          
          expect(res.body).to.have.property('error', 'Validation Error');
          expect(res.body).to.have.property('message');
          
          done();
        });
    });

    it('should fail with invalid email format', (done) => {
      request(app)
        .post('/api/auth/signup')
        .send({
          username: 'testuser3',
          email: 'invalid-email',
          password: 'password123'
        })
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          
          expect(res.body).to.have.property('error', 'Validation Error');
          expect(res.body.message).to.include('Invalid email format');
          
          done();
        });
    });

    it('should fail with short password', (done) => {
      request(app)
        .post('/api/auth/signup')
        .send({
          username: 'testuser4',
          email: 'test4@example.com',
          password: '12345' // Less than 6 characters
        })
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          
          expect(res.body).to.have.property('error', 'Validation Error');
          expect(res.body.message).to.include('at least 6 characters');
          
          done();
        });
    });

    it('should fail with duplicate email', (done) => {
      request(app)
        .post('/api/auth/signup')
        .send({
          username: 'testuser5',
          email: 'test@example.com', // Already exists
          password: 'password123'
        })
        .expect(409)
        .end((err, res) => {
          if (err) return done(err);
          
          expect(res.body).to.have.property('error', 'Conflict');
          expect(res.body.message).to.include('Email already registered');
          
          done();
        });
    });
  });

  describe('POST /api/auth/login', () => {
    it('should login successfully with correct credentials', (done) => {
      request(app)
        .post('/api/auth/login')
        .send({
          email: 'test@example.com',
          password: 'password123'
        })
        .expect(200)
        .end((err, res) => {
          if (err) return done(err);
          
          expect(res.body).to.have.property('success', true);
          expect(res.body).to.have.property('message', 'Login successful');
          expect(res.body.data).to.have.property('user');
          expect(res.body.data).to.have.property('token');
          expect(res.body.data.user).to.have.property('email', 'test@example.com');
          
          done();
        });
    });

    it('should fail with incorrect password', (done) => {
      request(app)
        .post('/api/auth/login')
        .send({
          email: 'test@example.com',
          password: 'wrongpassword'
        })
        .expect(401)
        .end((err, res) => {
          if (err) return done(err);
          
          expect(res.body).to.have.property('error', 'Unauthorized');
          expect(res.body.message).to.include('Invalid credentials');
          
          done();
        });
    });

    it('should fail with non-existent email', (done) => {
      request(app)
        .post('/api/auth/login')
        .send({
          email: 'nonexistent@example.com',
          password: 'password123'
        })
        .expect(401)
        .end((err, res) => {
          if (err) return done(err);
          
          expect(res.body).to.have.property('error', 'Unauthorized');
          
          done();
        });
    });

    it('should fail with missing credentials', (done) => {
      request(app)
        .post('/api/auth/login')
        .send({
          email: 'test@example.com'
          // Missing password
        })
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          
          expect(res.body).to.have.property('error', 'Validation Error');
          
          done();
        });
    });
  });

  describe('GET /api/auth/me', () => {
    it('should get current user profile with valid token', (done) => {
      request(app)
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200)
        .end((err, res) => {
          if (err) return done(err);
          
          expect(res.body).to.have.property('success', true);
          expect(res.body.data).to.have.property('id', testUserId);
          expect(res.body.data).to.have.property('username', 'testuser');
          expect(res.body.data).to.have.property('email', 'test@example.com');
          expect(res.body.data).to.not.have.property('password_hash');
          
          done();
        });
    });

    it('should fail without token', (done) => {
      request(app)
        .get('/api/auth/me')
        .expect(401)
        .end((err, res) => {
          if (err) return done(err);
          
          expect(res.body).to.have.property('error', 'Unauthorized');
          expect(res.body.message).to.include('No token provided');
          
          done();
        });
    });

    it('should fail with invalid token', (done) => {
      request(app)
        .get('/api/auth/me')
        .set('Authorization', 'Bearer invalid-token-here')
        .expect(401)
        .end((err, res) => {
          if (err) return done(err);
          
          expect(res.body).to.have.property('error', 'Unauthorized');
          
          done();
        });
    });
  });

  describe('POST /api/auth/logout', () => {
    it('should logout successfully with valid token', (done) => {
      request(app)
        .post('/api/auth/logout')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200)
        .end((err, res) => {
          if (err) return done(err);
          
          expect(res.body).to.have.property('success', true);
          expect(res.body).to.have.property('message', 'Logout successful');
          
          done();
        });
    });

    it('should fail logout without token', (done) => {
      request(app)
        .post('/api/auth/logout')
        .expect(401)
        .end((err, res) => {
          if (err) return done(err);
          
          expect(res.body).to.have.property('error', 'Unauthorized');
          
          done();
        });
    });
  });

  describe('Protected Notes Routes', () => {
    let newNoteId;

    it('should create note with authentication', (done) => {
      // First, login again to get fresh token
      request(app)
        .post('/api/auth/login')
        .send({
          email: 'test@example.com',
          password: 'password123'
        })
        .end((err, res) => {
          if (err) return done(err);
          
          const token = res.body.data.token;
          
          // Now create a note
          request(app)
            .post('/api/notes')
            .set('Authorization', `Bearer ${token}`)
            .send({
              title: 'Test Note',
              content: 'This is a test note'
            })
            .expect(201)
            .end((err, res) => {
              if (err) return done(err);
              
              expect(res.body).to.have.property('success', true);
              expect(res.body.data).to.have.property('id');
              expect(res.body.data).to.have.property('title', 'Test Note');
              
              newNoteId = res.body.data.id;
              
              done();
            });
        });
    });

    it('should fail to create note without authentication', (done) => {
      request(app)
        .post('/api/notes')
        .send({
          title: 'Unauthorized Note',
          content: 'This should fail'
        })
        .expect(401)
        .end((err, res) => {
          if (err) return done(err);
          
          expect(res.body).to.have.property('error', 'Unauthorized');
          
          done();
        });
    });

    it('should get only user-specific notes', (done) => {
      // Login and get notes
      request(app)
        .post('/api/auth/login')
        .send({
          email: 'test@example.com',
          password: 'password123'
        })
        .end((err, res) => {
          if (err) return done(err);
          
          const token = res.body.data.token;
          
          request(app)
            .get('/api/notes')
            .set('Authorization', `Bearer ${token}`)
            .expect(200)
            .end((err, res) => {
              if (err) return done(err);
              
              expect(res.body).to.have.property('success', true);
              expect(res.body.data).to.be.an('array');
              expect(res.body.data.length).to.be.greaterThan(0);
              
              // All notes should belong to the test user
              res.body.data.forEach(note => {
                expect(note).to.have.property('user_id', testUserId);
              });
              
              done();
            });
        });
    });
  });
});
