import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

// Create axios instance with auth token
const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

/**
 * Signup new user
 */
export const signup = async (username, email, password) => {
  try {
    const response = await axios.post(`${API_URL}/auth/signup`, {
      username,
      email,
      password,
    });
    return response.data.data; // Returns { user, token }
  } catch (error) {
    console.error('Signup API Error:', error.response?.data || error.message);
    throw error;
  }
};

/**
 * Login user
 */
export const login = async (email, password) => {
  try {
    const response = await axios.post(`${API_URL}/auth/login`, {
      email,
      password,
    });
    return response.data.data; // Returns { user, token }
  } catch (error) {
    console.error('Login API Error:', error.response?.data || error.message);
    throw error;
  }
};

/**
 * Get current user profile
 */
export const getProfile = async () => {
  try {
    const response = await axios.get(`${API_URL}/auth/me`, {
      headers: getAuthHeaders(),
    });
    return response.data.data;
  } catch (error) {
    console.error('Get Profile API Error:', error.response?.data || error.message);
    throw error;
  }
};

/**
 * Update user profile
 */
export const updateProfile = async (username, email) => {
  try {
    const response = await axios.put(
      `${API_URL}/auth/profile`,
      { username, email },
      { headers: getAuthHeaders() }
    );
    return response.data.data;
  } catch (error) {
    console.error('Update Profile API Error:', error.response?.data || error.message);
    throw error;
  }
};

/**
 * Change password
 */
export const changePassword = async (currentPassword, newPassword) => {
  try {
    const response = await axios.put(
      `${API_URL}/auth/password`,
      { currentPassword, newPassword },
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (error) {
    console.error('Change Password API Error:', error.response?.data || error.message);
    throw error;
  }
};

/**
 * Logout user
 */
export const logout = async () => {
  try {
    await axios.post(`${API_URL}/auth/logout`, {}, {
      headers: getAuthHeaders(),
    });
  } catch (error) {
    console.error('Logout API Error:', error.response?.data || error.message);
    // Don't throw error on logout - we'll clear local storage anyway
  }
};
