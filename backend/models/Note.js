const { promisePool } = require('../config/database');
const logger = require('../utils/logger');

class Note {
  /**
   * Get all notes
   */
  static async findAll() {
    try {
      const [rows] = await promisePool.query(
        'SELECT * FROM notes ORDER BY created_at DESC'
      );
      return rows;
    } catch (error) {
      logger.error({ error: error.message }, 'Error fetching all notes');
      throw error;
    }
  }

  /**
   * Get note by ID
   */
  static async findById(id) {
    try {
      const [rows] = await promisePool.query(
        'SELECT * FROM notes WHERE id = ?',
        [id]
      );
      return rows[0];
    } catch (error) {
      logger.error({ error: error.message, id }, 'Error fetching note by ID');
      throw error;
    }
  }

  /**
   * Create new note
   */
  static async create(noteData) {
    const { title, content } = noteData;
    try {
      const [result] = await promisePool.query(
        'INSERT INTO notes (title, content) VALUES (?, ?)',
        [title, content]
      );
      return {
        id: result.insertId,
        title,
        content
      };
    } catch (error) {
      logger.error({ error: error.message, noteData }, 'Error creating note');
      throw error;
    }
  }

  /**
   * Update note by ID
   */
  static async update(id, noteData) {
    const { title, content } = noteData;
    try {
      const [result] = await promisePool.query(
        'UPDATE notes SET title = ?, content = ? WHERE id = ?',
        [title, content, id]
      );
      
      if (result.affectedRows === 0) {
        return null;
      }
      
      return {
        id,
        title,
        content
      };
    } catch (error) {
      logger.error({ error: error.message, id, noteData }, 'Error updating note');
      throw error;
    }
  }

  /**
   * Delete note by ID
   */
  static async delete(id) {
    try {
      const [result] = await promisePool.query(
        'DELETE FROM notes WHERE id = ?',
        [id]
      );
      return result.affectedRows > 0;
    } catch (error) {
      logger.error({ error: error.message, id }, 'Error deleting note');
      throw error;
    }
  }

  /**
   * Search notes by title or content
   */
  static async search(query) {
    try {
      const searchTerm = `%${query}%`;
      const [rows] = await promisePool.query(
        'SELECT * FROM notes WHERE title LIKE ? OR content LIKE ? ORDER BY created_at DESC',
        [searchTerm, searchTerm]
      );
      return rows;
    } catch (error) {
      logger.error({ error: error.message, query }, 'Error searching notes');
      throw error;
    }
  }
}

module.exports = Note;
