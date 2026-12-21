const { expect } = require('chai');
const User = require('../models/User');
const { promisePool } = require('../config/database');

describe('User Model Tests', () => {
  let testUserId;
  const testEmail = 'modeltest@example.com';
  const testUsername = 'modeltestuser';
  const testPassword = 'testpassword123';

  // Clean up before tests
  before(async () => {
    await promisePool.query('DELETE FROM users WHERE email = ?', [testEmail]);
  });

  // Clean up after tests
  after(async () => {
    if (testUserId) {
      await promisePool.query('DELETE FROM users WHERE id = ?', [testUserId]);
    }
  });

  describe('User.create()', () => {
    it('should create a new user with hashed password', async () => {
      const user = await User.create({
        username: testUsername,
        email: testEmail,
        password: testPassword
      });

      expect(user).to.have.property('id');
      expect(user).to.have.property('username', testUsername);
      expect(user).to.have.property('email', testEmail);
      expect(user).to.not.have.property('password');
      expect(user).to.not.have.property('password_hash');

      testUserId = user.id;
    });

    it('should hash the password correctly', async () => {
      // Verify password is hashed in database
      const [rows] = await promisePool.query(
        'SELECT password_hash FROM users WHERE id = ?',
        [testUserId]
      );

      expect(rows[0].password_hash).to.exist;
      expect(rows[0].password_hash).to.not.equal(testPassword);
      expect(rows[0].password_hash).to.have.lengthOf.at.least(50); // bcrypt hash length
    });
  });

  describe('User.findByEmail()', () => {
    it('should find user by email', async () => {
      const user = await User.findByEmail(testEmail);

      expect(user).to.exist;
      expect(user).to.have.property('id', testUserId);
      expect(user).to.have.property('username', testUsername);
      expect(user).to.have.property('email', testEmail);
      expect(user).to.have.property('password_hash');
    });

    it('should return undefined for non-existent email', async () => {
      const user = await User.findByEmail('nonexistent@example.com');

      expect(user).to.be.undefined;
    });
  });

  describe('User.findByUsername()', () => {
    it('should find user by username', async () => {
      const user = await User.findByUsername(testUsername);

      expect(user).to.exist;
      expect(user).to.have.property('id', testUserId);
      expect(user).to.have.property('username', testUsername);
      expect(user).to.have.property('email', testEmail);
    });

    it('should return undefined for non-existent username', async () => {
      const user = await User.findByUsername('nonexistentuser');

      expect(user).to.be.undefined;
    });
  });

  describe('User.findById()', () => {
    it('should find user by ID', async () => {
      const user = await User.findById(testUserId);

      expect(user).to.exist;
      expect(user).to.have.property('id', testUserId);
      expect(user).to.have.property('username', testUsername);
      expect(user).to.have.property('email', testEmail);
      expect(user).to.not.have.property('password_hash'); // Should not return password_hash
    });

    it('should return undefined for non-existent ID', async () => {
      const user = await User.findById(999999);

      expect(user).to.be.undefined;
    });
  });

  describe('User.verifyPassword()', () => {
    it('should return true for correct password', async () => {
      const user = await User.findByEmail(testEmail);
      const isValid = await User.verifyPassword(testPassword, user.password_hash);

      expect(isValid).to.be.true;
    });

    it('should return false for incorrect password', async () => {
      const user = await User.findByEmail(testEmail);
      const isValid = await User.verifyPassword('wrongpassword', user.password_hash);

      expect(isValid).to.be.false;
    });
  });

  describe('User.update()', () => {
    it('should update user information', async () => {
      const updatedUser = await User.update(testUserId, {
        username: 'updatedusername',
        email: 'updated@example.com'
      });

      expect(updatedUser).to.exist;
      expect(updatedUser).to.have.property('username', 'updatedusername');
      expect(updatedUser).to.have.property('email', 'updated@example.com');

      // Revert changes for cleanup
      await User.update(testUserId, {
        username: testUsername,
        email: testEmail
      });
    });
  });

  describe('User.updatePassword()', () => {
    it('should update user password', async () => {
      const newPassword = 'newpassword456';
      const result = await User.updatePassword(testUserId, newPassword);

      expect(result).to.be.true;

      // Verify new password works
      const user = await User.findByEmail(testEmail);
      const isValid = await User.verifyPassword(newPassword, user.password_hash);
      expect(isValid).to.be.true;

      // Revert password
      await User.updatePassword(testUserId, testPassword);
    });
  });

  describe('User.delete()', () => {
    it('should delete user', async () => {
      // Create a temporary user to delete
      const tempUser = await User.create({
        username: 'tempuser',
        email: 'temp@example.com',
        password: 'temppass123'
      });

      const deleted = await User.delete(tempUser.id);
      expect(deleted).to.be.true;

      // Verify user is deleted
      const user = await User.findById(tempUser.id);
      expect(user).to.be.undefined;
    });

    it('should return false for non-existent user', async () => {
      const deleted = await User.delete(999999);
      expect(deleted).to.be.false;
    });
  });
});
