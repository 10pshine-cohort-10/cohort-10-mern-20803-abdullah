const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const {
  createNote,
  getAllNotes,
  getNoteById,
  updateNote,
  deleteNote,
} = require('../controllers/notesController');

// @route   POST /api/notes
// @desc    Create a new note
// @access  Private
router.post('/', authenticate, createNote);

// @route   GET /api/notes
// @desc    Get all notes for authenticated user
// @access  Private
router.get('/', authenticate, getAllNotes);

// @route   GET /api/notes/:id
// @desc    Get a single note by ID
// @access  Private
router.get('/:id', authenticate, getNoteById);

// @route   PUT /api/notes/:id
// @desc    Update a note
// @access  Private
router.put('/:id', authenticate, updateNote);

// @route   DELETE /api/notes/:id
// @desc    Delete a note
// @access  Private
router.delete('/:id', authenticate, deleteNote);

module.exports = router;
