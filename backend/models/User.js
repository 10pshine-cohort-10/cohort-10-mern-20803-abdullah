const { promisePool } = require('../config/database');
const bcrypt = require('bcryptjs');
const logger = require('../utils/logger');

class User {
  /**
   * Create new user
   */
  static async create(userData) {
    const { username, email, password } = userData;
    
    try {
      // Hash password
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(password, salt);
      
      const [result] = await promisePool.query(
        'INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)',
        [username, email, passwordHash]
      );
      
      return {
        id: result.insertId,
        username,
        email
      };
    } catch (error) {
      logger.error({ error: error.message, userData: { username, email } }, 'Error creating user');
      throw error;
    }
  }

  /**
   * Find user by email
   */
  static async findByEmail(email) {
    try {
      const [rows] = await promisePool.query(
        'SELECT * FROM users WHERE email = ?',
        [email]
      );
      return rows[0];
    } catch (error) {
      logger.error({ error: error.message, email }, 'Error finding user by email');
      throw error;
    }
  }

  /**
   * Find user by username
   */
  static async findByUsername(username) {
    try {
      const [rows] = await promisePool.query(
        'SELECT * FROM users WHERE username = ?',
        [username]
      );
      return rows[0];
    } catch (error) {
      logger.error({ error: error.message, username }, 'Error finding user by username');
      throw error;
    }
  }

  /**
   * Find user by ID
   */
  static async findById(id) {
    try {
      const [rows] = await promisePool.query(
        'SELECT id, username, email, created_at FROM users WHERE id = ?',
        [id]
      );
      return rows[0];
    } catch (error) {
      logger.error({ error: error.message, id }, 'Error finding user by ID');
      throw error;
    }
  }

  /**
   * Verify password
   */
  static async verifyPassword(plainPassword, hashedPassword) {
    try {
      return await bcrypt.compare(plainPassword, hashedPassword);
    } catch (error) {
      logger.error({ error: error.message }, 'Error verifying password');
      throw error;
    }
  }

  /**
   * Update user password
   */
  static async updatePassword(userId, newPassword) {
    try {
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(newPassword, salt);
      
      const [result] = await promisePool.query(
        'UPDATE users SET password_hash = ? WHERE id = ?',
        [passwordHash, userId]
      );
      
      return result.affectedRows > 0;
    } catch (error) {
      logger.error({ error: error.message, userId }, 'Error updating password');
      throw error;
    }
  }

  /**
   * Update user profile
   */
  static async update(userId, userData) {
    const { username, email } = userData;
    
    try {
      const [result] = await promisePool.query(
        'UPDATE users SET username = ?, email = ? WHERE id = ?',
        [username, email, userId]
      );
      
      if (result.affectedRows === 0) {
        return null;
      }
      
      return {
        id: userId,
        username,
        email
      };
    } catch (error) {
      logger.error({ error: error.message, userId, userData }, 'Error updating user');
      throw error;
    }
  }

  /**
   * Delete user
   */
  static async delete(userId) {
    try {
      const [result] = await promisePool.query(
        'DELETE FROM users WHERE id = ?',
        [userId]
      );
      return result.affectedRows > 0;
    } catch (error) {
      logger.error({ error: error.message, userId }, 'Error deleting user');
      throw error;
    }
  }
}

module.exports = User;
