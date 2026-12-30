# 🔧 Resolve Merge Conflicts - Step by Step

## 📋 Situation

- PR #3 (backend API) was merged to `main`
- PR #4 (notes UI) has conflicts with `main`
- File: `backend/controllers/notesController.js` has conflicts
- Need to resolve and update PR

---

## ✅ Solution: Merge Main into Your Branch

### Step 1: Update Your Branch with Main

Run these commands in your terminal:

```bash
# Make sure you're on your feature branch
git checkout feature/frontend/notes-ui

# Fetch latest from origin
git fetch origin

# Merge main into your branch
git merge origin/main
```

### Step 2: Git Will Show Conflicts

You'll see output like:
```
Auto-merging backend/controllers/notesController.js
CONFLICT (content): Merge conflict in backend/controllers/notesController.js
Automatic merge failed; fix conflicts and then commit the result.
```

### Step 3: Open Conflicted File

Open: `backend/controllers/notesController.js`

You'll see conflict markers:
```javascript
<<<<<<< HEAD
// Your version (feature/frontend/notes-ui)
=======
// Main version (what's in main branch)
>>>>>>> origin/main
```

###Step 4: Resolve the Conflict

**Keep the version from main (PR #3) since it's the latest approved code:**

Replace the ENTIRE file content with this cleaned version:

```javascript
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
```

**Key differences from your version:**
- Uses `next(error)` instead of inline error responses
- Slightly different error message format
- This is the approved version from PR #3

### Step 5: Stage the Resolved File

```bash
# After fixing the file
git add backend/controllers/notesController.js
```

### Step 6: Check for Other Conflicts

```bash
git status
```

If there are more conflicts, resolve them similarly. If not, continue...

### Step 7: Complete the Merge

```bash
# Commit the merge
git commit -m "chore: resolve merge conflicts with main"
```

### Step 8: Push to Update PR

```bash
# Push the resolved changes
git push origin feature/frontend/notes-ui
```

### Step 9: Verify on GitHub

- Go to your PR on GitHub
- Conflicts should be resolved
- PR should show "This branch has no conflicts with the base branch"

---

## 🎯 Quick Command Summary

```bash
# Run all these in order:
git checkout feature/frontend/notes-ui
git fetch origin
git merge origin/main
# Fix conflicts in notesController.js
git add backend/controllers/notesController.js
git status  # Check no more conflicts
git commit -m "chore: resolve merge conflicts with main"
git push origin feature/frontend/notes-ui
```

---

## 📝 What Changed

**Your version had:**
- `searchNotes` function (not in main)
- Different error handling
- More detailed logging

**Main version has:**
- Cleaner error handling with `next(error)`
- Standardized format
- Approved by mentor

**Keep main's version** since it's already approved!

---

## ⚠️ If You Get More Conflicts

Check these files too:
- `backend/models/Note.js`
- `backend/routes/notes.js`
- `backend/server.js`

Resolve each one, then:
```bash
git add <file>
git commit
git push
```

---

## ✅ After Resolution

**Comment on PR:**
```markdown
## ✅ Conflicts Resolved

Merged latest changes from main branch.
Resolved conflicts in notesController.js by keeping the approved version from PR #3.

Ready for review! 🚀
```

---

**Start resolving now! Run the commands above.** 🔧
