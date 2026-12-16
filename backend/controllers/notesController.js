const Note = require('../models/Note');
const logger = require('../utils/logger');

/**
 * Create a new note
 * POST /api/notes
 */
exports.createNote = async (req, res, next) => {
  try {
    const { title, content } = req.body;

    // Validation
    if (!title || title.trim() === '') {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Title is required',
      });
    }

    const note = await Note.create({ title, content: content || '' });

    res.status(201).json({
      success: true,
      message: 'Note created successfully',
      data: note,
    });
  } catch (error) {
    logger.error({ error: error.message }, 'Error in createNote controller');
    next(error);
  }
};

/**
 * Get all notes
 * GET /api/notes
 */
exports.getAllNotes = async (req, res, next) => {
  try {
    const notes = await Note.findAll();

    res.status(200).json({
      success: true,
      count: notes.length,
      data: notes,
    });
  } catch (error) {
    logger.error({ error: error.message }, 'Error in getAllNotes controller');
    next(error);
  }
};

/**
 * Get a single note by ID
 * GET /api/notes/:id
 */
exports.getNoteById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const note = await Note.findById(id);

    if (!note) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Note with id ${id} not found`,
      });
    }

    res.status(200).json({
      success: true,
      data: note,
    });
  } catch (error) {
    logger.error({ error: error.message }, 'Error in getNoteById controller');
    next(error);
  }
};

/**
 * Update a note
 * PUT /api/notes/:id
 */
exports.updateNote = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;

    // Validation
    if (!title || title.trim() === '') {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Title is required',
      });
    }

    const note = await Note.update(id, { title, content: content || '' });

    if (!note) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Note with id ${id} not found`,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Note updated successfully',
      data: note,
    });
  } catch (error) {
    logger.error({ error: error.message }, 'Error in updateNote controller');
    next(error);
  }
};

/**
 * Delete a note
 * DELETE /api/notes/:id
 */
exports.deleteNote = async (req, res, next) => {
  try {
    const { id } = req.params;

    const deleted = await Note.delete(id);

    if (!deleted) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Note with id ${id} not found`,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Note deleted successfully',
    });
  } catch (error) {
    logger.error({ error: error.message }, 'Error in deleteNote controller');
    next(error);
  }
};
