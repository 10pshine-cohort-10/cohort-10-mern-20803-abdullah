const Note = require('../models/Note');
const logger = require('../utils/logger');

/**
 * Get all notes
 * GET /api/notes
 */
exports.getAllNotes = async (req, res) => {
  try {
    const notes = await Note.findAll();
    logger.info({ count: notes.length }, 'Fetched all notes');
    res.status(200).json({
      success: true,
      count: notes.length,
      data: notes
    });
  } catch (error) {
    logger.error({ error: error.message }, 'Error in getAllNotes');
    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: 'Failed to fetch notes'
    });
  }
};

/**
 * Get note by ID
 * GET /api/notes/:id
 */
exports.getNoteById = async (req, res) => {
  try {
    const { id } = req.params;
    const note = await Note.findById(id);
    
    if (!note) {
      logger.warn({ id }, 'Note not found');
      return res.status(404).json({
        success: false,
        error: 'Not Found',
        message: 'Note not found'
      });
    }
    
    logger.info({ id }, 'Fetched note by ID');
    res.status(200).json({
      success: true,
      data: note
    });
  } catch (error) {
    logger.error({ error: error.message, id: req.params.id }, 'Error in getNoteById');
    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: 'Failed to fetch note'
    });
  }
};

/**
 * Create new note
 * POST /api/notes
 */
exports.createNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    
    // Validation
    if (!title || title.trim() === '') {
      return res.status(400).json({
        success: false,
        error: 'Validation Error',
        message: 'Title is required'
      });
    }
    
    const note = await Note.create({ title, content });
    logger.info({ noteId: note.id }, 'Created new note');
    
    res.status(201).json({
      success: true,
      message: 'Note created successfully',
      data: note
    });
  } catch (error) {
    logger.error({ error: error.message, body: req.body }, 'Error in createNote');
    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: 'Failed to create note'
    });
  }
};

/**
 * Update note by ID
 * PUT /api/notes/:id
 */
exports.updateNote = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;
    
    // Validation
    if (!title || title.trim() === '') {
      return res.status(400).json({
        success: false,
        error: 'Validation Error',
        message: 'Title is required'
      });
    }
    
    const note = await Note.update(id, { title, content });
    
    if (!note) {
      logger.warn({ id }, 'Note not found for update');
      return res.status(404).json({
        success: false,
        error: 'Not Found',
        message: 'Note not found'
      });
    }
    
    logger.info({ id }, 'Updated note');
    res.status(200).json({
      success: true,
      message: 'Note updated successfully',
      data: note
    });
  } catch (error) {
    logger.error({ error: error.message, id: req.params.id }, 'Error in updateNote');
    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: 'Failed to update note'
    });
  }
};

/**
 * Delete note by ID
 * DELETE /api/notes/:id
 */
exports.deleteNote = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Note.delete(id);
    
    if (!deleted) {
      logger.warn({ id }, 'Note not found for deletion');
      return res.status(404).json({
        success: false,
        error: 'Not Found',
        message: 'Note not found'
      });
    }
    
    logger.info({ id }, 'Deleted note');
    res.status(200).json({
      success: true,
      message: 'Note deleted successfully'
    });
  } catch (error) {
    logger.error({ error: error.message, id: req.params.id }, 'Error in deleteNote');
    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: 'Failed to delete note'
    });
  }
};

/**
 * Search notes
 * GET /api/notes/search?q=query
 */
exports.searchNotes = async (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q || q.trim() === '') {
      return res.status(400).json({
        success: false,
        error: 'Validation Error',
        message: 'Search query is required'
      });
    }
    
    const notes = await Note.search(q);
    logger.info({ query: q, count: notes.length }, 'Searched notes');
    
    res.status(200).json({
      success: true,
      count: notes.length,
      data: notes
    });
  } catch (error) {
    logger.error({ error: error.message, query: req.query.q }, 'Error in searchNotes');
    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: 'Failed to search notes'
    });
  }
};
