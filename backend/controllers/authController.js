const User = require('../models/User');
const { generateToken } = require('../utils/jwt');
const logger = require('../utils/logger');

/**
 * Register new user
 * POST /api/auth/signup
 */
exports.signup = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;
    
    // Validation
    if (!username || !email || !password) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Username, email, and password are required'
      });
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Invalid email format'
      });
    }
    
    // Password validation
    if (password.length < 6) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Password must be at least 6 characters long'
      });
    }
    
    // Check if user already exists
    const existingUserByEmail = await User.findByEmail(email);
    if (existingUserByEmail) {
      return res.status(409).json({
        error: 'Conflict',
        message: 'Email already registered'
      });
    }
    
    const existingUserByUsername = await User.findByUsername(username);
    if (existingUserByUsername) {
      return res.status(409).json({
        error: 'Conflict',
        message: 'Username already taken'
      });
    }
    
    // Create user
    const user = await User.create({ username, email, password });
    
    // Generate token
    const token = generateToken({ userId: user.id });
    
    logger.info({ userId: user.id, username: user.username }, 'User registered successfully');
    
    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        user: {
          id: user.id,
          username: user.username,
          email: user.email
        },
        token
      }
    });
  } catch (error) {
    logger.error({ error: error.message, body: req.body }, 'Error in signup controller');
    next(error);
  }
};

/**
 * Login user
 * POST /api/auth/login
 */
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    
    // Validation
    if (!email || !password) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Email and password are required'
      });
    }
    
    // Find user
    const user = await User.findByEmail(email);
    if (!user) {
      return res.status(401).json({
        error: 'Authentication Failed',
        message: 'Invalid email or password'
      });
    }
    
    // Verify password
    const isValidPassword = await User.verifyPassword(password, user.password_hash);
    if (!isValidPassword) {
      return res.status(401).json({
        error: 'Authentication Failed',
        message: 'Invalid email or password'
      });
    }
    
    // Generate token
    const token = generateToken({ userId: user.id });
    
    logger.info({ userId: user.id, username: user.username }, 'User logged in successfully');
    
    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        user: {
          id: user.id,
          username: user.username,
          email: user.email
        },
        token
      }
    });
  } catch (error) {
    logger.error({ error: error.message }, 'Error in login controller');
    next(error);
  }
};

/**
 * Get current user profile
 * GET /api/auth/me
 */
exports.getProfile = async (req, res, next) => {
  try {
    // User is attached by auth middleware
    const user = await User.findById(req.user.id);
    
    if (!user) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'User not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: {
        id: user.id,
        username: user.username,
        email: user.email,
        createdAt: user.created_at
      }
    });
  } catch (error) {
    logger.error({ error: error.message, userId: req.user?.id }, 'Error in getProfile controller');
    next(error);
  }
};

/**
 * Update user profile
 * PUT /api/auth/profile
 */
exports.updateProfile = async (req, res, next) => {
  try {
    const { username, email } = req.body;
    
    // Validation
    if (!username || !email) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Username and email are required'
      });
    }
    
    // Check if username is taken by another user
    const existingUser = await User.findByUsername(username);
    if (existingUser && existingUser.id !== req.user.id) {
      return res.status(409).json({
        error: 'Conflict',
        message: 'Username already taken'
      });
    }
    
    // Update user
    const updatedUser = await User.update(req.user.id, { username, email });
    
    if (!updatedUser) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'User not found'
      });
    }
    
    logger.info({ userId: req.user.id }, 'User profile updated');
    
    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: updatedUser
    });
  } catch (error) {
    logger.error({ error: error.message, userId: req.user?.id }, 'Error in updateProfile controller');
    next(error);
  }
};

/**
 * Change password
 * PUT /api/auth/password
 */
exports.changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    
    // Validation
    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Current password and new password are required'
      });
    }
    
    if (newPassword.length < 6) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'New password must be at least 6 characters long'
      });
    }
    
    // Get user with password
    const user = await User.findByEmail(req.user.email);
    
    // Verify current password
    const isValidPassword = await User.verifyPassword(currentPassword, user.password_hash);
    if (!isValidPassword) {
      return res.status(401).json({
        error: 'Authentication Failed',
        message: 'Current password is incorrect'
      });
    }
    
    // Update password
    await User.updatePassword(req.user.id, newPassword);
    
    logger.info({ userId: req.user.id }, 'Password changed successfully');
    
    res.status(200).json({
      success: true,
      message: 'Password changed successfully'
    });
  } catch (error) {
    logger.error({ error: error.message, userId: req.user?.id }, 'Error in changePassword controller');
    next(error);
  }
};

/**
 * Logout user (client-side token removal)
 * POST /api/auth/logout
 */
exports.logout = async (req, res) => {
  // With JWT, logout is handled client-side by removing the token
  // This endpoint is here for consistency and future stateful logout if needed
  
  logger.info({ userId: req.user?.id }, 'User logged out');
  
  res.status(200).json({
    success: true,
    message: 'Logout successful'
  });
};
