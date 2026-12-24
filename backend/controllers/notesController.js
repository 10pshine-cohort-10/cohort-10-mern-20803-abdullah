const Note = require('../models/Note');
const logger = require('../utils/logger');

/**
 * Create a new note
 * POST /api/notes
 */
exports.createNote = async (req, res, next) => {
  try {
    const { title, content, tags } = req.body;

    // Validation
    if (!title || title.trim() === '') {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Title is required',
      });
    }

    // Create note with user ID from authenticated user
    const note = await Note.create({ 
      title, 
      content: content || '',
      tags: tags || '',
      userId: req.user.id 
    });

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
 * Get all notes for authenticated user
 * GET /api/notes
 * Supports query parameters: search, dateFrom, dateTo, sortBy, sortOrder, limit, offset
 */
exports.getAllNotes = async (req, res, next) => {
  try {
    const {
      search,
      dateFrom,
      dateTo,
      sortBy,
      sortOrder,
      limit,
      offset
    } = req.query;

    // If any filter parameters are provided, use search and filter
    if (search || dateFrom || dateTo || sortBy || limit || offset) {
      const result = await Note.searchAndFilter(req.user.id, {
        search,
        dateFrom,
        dateTo,
        sortBy,
        sortOrder,
        limit,
        offset
      });

      return res.status(200).json({
        success: true,
        count: result.notes.length,
        total: result.total,
        limit: result.limit,
        offset: result.offset,
        hasMore: result.hasMore,
        data: result.notes,
      });
    }

    // Otherwise, get all notes (original behavior)
    const notes = await Note.findByUserId(req.user.id);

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

    // Verify note belongs to authenticated user
    if (note.user_id !== req.user.id) {
      return res.status(403).json({
        error: 'Forbidden',
        message: 'You do not have permission to access this note',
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
    const { title, content, tags } = req.body;

    // Validation
    if (!title || title.trim() === '') {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Title is required',
      });
    }

    // Check if note exists and belongs to user
    const existingNote = await Note.findById(id);
    
    if (!existingNote) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Note with id ${id} not found`,
      });
    }

    // Verify note belongs to authenticated user
    if (existingNote.user_id !== req.user.id) {
      return res.status(403).json({
        error: 'Forbidden',
        message: 'You do not have permission to update this note',
      });
    }

    const note = await Note.update(id, { title, content: content || '', tags: tags || '' });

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

    // Check if note exists and belongs to user
    const existingNote = await Note.findById(id);
    
    if (!existingNote) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Note with id ${id} not found`,
      });
    }

    // Verify note belongs to authenticated user
    if (existingNote.user_id !== req.user.id) {
      return res.status(403).json({
        error: 'Forbidden',
        message: 'You do not have permission to delete this note',
      });
    }

    const deleted = await Note.delete(id);

    res.status(200).json({
      success: true,
      message: 'Note deleted successfully',
    });
  } catch (error) {
    logger.error({ error: error.message }, 'Error in deleteNote controller');
    next(error);
  }
};


/**
 * Get all tags for user
 * GET /api/notes/tags
 */
exports.getUserTags = async (req, res, next) => {
  try {
    const tags = await Note.getUserTags(req.user.id);

    res.status(200).json({
      success: true,
      data: tags,
      count: tags.length,
    });
  } catch (error) {
    logger.error({ error: error.message }, 'Error in getUserTags controller');
    next(error);
  }
};

/**
 * Get notes by tag
 * GET /api/notes/tag/:tagName
 */
exports.getNotesByTag = async (req, res, next) => {
  try {
    const { tagName } = req.params;
    const notes = await Note.findByTag(req.user.id, tagName);

    res.status(200).json({
      success: true,
      data: notes,
      count: notes.length,
      tag: tagName,
    });
  } catch (error) {
    logger.error({ error: error.message }, 'Error in getNotesByTag controller');
    next(error);
  }
};
