const express = require('express');
const router = express.Router();
const notesController = require('../controllers/notesController');

/**
 * @route   GET /api/notes/search
 * @desc    Search notes by title or content
 * @access  Public
 */
router.get('/search', notesController.searchNotes);

/**
 * @route   GET /api/notes
 * @desc    Get all notes
 * @access  Public
 */
router.get('/', notesController.getAllNotes);

/**
 * @route   GET /api/notes/:id
 * @desc    Get note by ID
 * @access  Public
 */
router.get('/:id', notesController.getNoteById);

/**
 * @route   POST /api/notes
 * @desc    Create a new note
 * @access  Public
 */
router.post('/', notesController.createNote);

/**
 * @route   PUT /api/notes/:id
 * @desc    Update note by ID
 * @access  Public
 */
router.put('/:id', notesController.updateNote);

/**
 * @route   DELETE /api/notes/:id
 * @desc    Delete note by ID
 * @access  Public
 */
router.delete('/:id', notesController.deleteNote);

module.exports = router;
