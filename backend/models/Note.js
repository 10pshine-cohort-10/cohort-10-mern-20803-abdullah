const { promisePool } = require('../config/database');
const logger = require('../utils/logger');

class Note {
  /**
   * Create a new note
   * @param {Object} noteData - Note data {title, content, userId}
   * @returns {Promise<Object>} Created note with id
   */
  static async create(noteData) {
    const { title, content, userId } = noteData;

    try {
      const [result] = await promisePool.query(
        'INSERT INTO notes (title, content, user_id) VALUES (?, ?, ?)',
        [title, content, userId]
      );

      logger.info({ noteId: result.insertId, userId }, 'Note created successfully');

      return {
        id: result.insertId,
        title,
        content,
        user_id: userId,
        created_at: new Date(),
        updated_at: new Date(),
      };
    } catch (error) {
      logger.error({ error: error.message }, 'Error creating note');
      throw error;
    }
  }

  /**
   * Get all notes
   * @returns {Promise<Array>} Array of notes
   */
  static async findAll() {
    try {
      const [rows] = await promisePool.query(
        'SELECT * FROM notes ORDER BY created_at DESC'
      );

      logger.info({ count: rows.length }, 'Notes retrieved successfully');
      return rows;
    } catch (error) {
      logger.error({ error: error.message }, 'Error fetching notes');
      throw error;
    }
  }

  /**
   * Get all notes for a specific user
   * @param {number} userId - User ID
   * @returns {Promise<Array>} Array of user's notes
   */
  static async findByUserId(userId) {
    try {
      const [rows] = await promisePool.query(
        'SELECT * FROM notes WHERE user_id = ? ORDER BY created_at DESC',
        [userId]
      );

      logger.info({ userId, count: rows.length }, 'User notes retrieved successfully');
      return rows;
    } catch (error) {
      logger.error({ error: error.message, userId }, 'Error fetching user notes');
      throw error;
    }
  }

  /**
   * Get a single note by ID
   * @param {number} id - Note ID
   * @returns {Promise<Object|null>} Note object or null if not found
   */
  static async findById(id) {
    try {
      const [rows] = await promisePool.query(
        'SELECT * FROM notes WHERE id = ?',
        [id]
      );

      if (rows.length === 0) {
        logger.warn({ noteId: id }, 'Note not found');
        return null;
      }

      logger.info({ noteId: id }, 'Note retrieved successfully');
      return rows[0];
    } catch (error) {
      logger.error({ error: error.message, noteId: id }, 'Error fetching note');
      throw error;
    }
  }

  /**
   * Update a note
   * @param {number} id - Note ID
   * @param {Object} noteData - Updated note data {title, content}
   * @returns {Promise<Object|null>} Updated note or null if not found
   */
  static async update(id, noteData) {
    const { title, content } = noteData;

    try {
      const [result] = await promisePool.query(
        'UPDATE notes SET title = ?, content = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
        [title, content, id]
      );

      if (result.affectedRows === 0) {
        logger.warn({ noteId: id }, 'Note not found for update');
        return null;
      }

      logger.info({ noteId: id }, 'Note updated successfully');
      return await this.findById(id);
    } catch (error) {
      logger.error({ error: error.message, noteId: id }, 'Error updating note');
      throw error;
    }
  }

  /**
   * Delete a note
   * @param {number} id - Note ID
   * @returns {Promise<boolean>} True if deleted, false if not found
   */
  static async delete(id) {
    try {
      const [result] = await promisePool.query(
        'DELETE FROM notes WHERE id = ?',
        [id]
      );

      if (result.affectedRows === 0) {
        logger.warn({ noteId: id }, 'Note not found for deletion');
        return false;
      }

      logger.info({ noteId: id }, 'Note deleted successfully');
      return true;
    } catch (error) {
      logger.error({ error: error.message, noteId: id }, 'Error deleting note');
      throw error;
    }
  }

  /**
   * Search and filter notes for a specific user
   * @param {number} userId - User ID
   * @param {Object} filters - Filter options {search, dateFrom, dateTo, sortBy, sortOrder, limit, offset}
   * @returns {Promise<Object>} Object with notes array and total count
   */
  static async searchAndFilter(userId, filters = {}) {
    const {
      search = '',
      dateFrom = null,
      dateTo = null,
      sortBy = 'created_at',
      sortOrder = 'DESC',
      limit = 50,
      offset = 0
    } = filters;

    try {
      let query = 'SELECT * FROM notes WHERE user_id = ?';
      let countQuery = 'SELECT COUNT(*) as total FROM notes WHERE user_id = ?';
      const params = [userId];
      const countParams = [userId];

      // Add search filter
      if (search && search.trim()) {
        query += ' AND (title LIKE ? OR content LIKE ?)';
        countQuery += ' AND (title LIKE ? OR content LIKE ?)';
        const searchTerm = `%${search.trim()}%`;
        params.push(searchTerm, searchTerm);
        countParams.push(searchTerm, searchTerm);
      }

      // Add date range filter
      if (dateFrom) {
        query += ' AND created_at >= ?';
        countQuery += ' AND created_at >= ?';
        params.push(dateFrom);
        countParams.push(dateFrom);
      }

      if (dateTo) {
        query += ' AND created_at <= ?';
        countQuery += ' AND created_at <= ?';
        params.push(dateTo);
        countParams.push(dateTo);
      }

      // Add sorting
      const validSortColumns = ['created_at', 'updated_at', 'title'];
      const validSortOrders = ['ASC', 'DESC'];
      const safeSortBy = validSortColumns.includes(sortBy) ? sortBy : 'created_at';
      const safeSortOrder = validSortOrders.includes(sortOrder.toUpperCase()) ? sortOrder.toUpperCase() : 'DESC';
      
      query += ` ORDER BY ${safeSortBy} ${safeSortOrder}`;

      // Add pagination
      query += ' LIMIT ? OFFSET ?';
      params.push(parseInt(limit), parseInt(offset));

      // Execute queries
      const [notes] = await promisePool.query(query, params);
      const [countResult] = await promisePool.query(countQuery, countParams);
      const total = countResult[0].total;

      logger.info({ 
        userId, 
        filters, 
        resultsCount: notes.length,
        total 
      }, 'Notes searched and filtered successfully');

      return {
        notes,
        total,
        limit: parseInt(limit),
        offset: parseInt(offset),
        hasMore: (parseInt(offset) + notes.length) < total
      };
    } catch (error) {
      logger.error({ error: error.message, userId, filters }, 'Error searching/filtering notes');
      throw error;
    }
  }
}

module.exports = Note;
