import React from 'react';
import './NoteCard.css';

function NoteCard({ note, onDelete, onEdit }) {
  const formatDate = (dateString) => {
    const options = { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div className="note-card">
      <div className="note-card-header">
        <h3>{note.title}</h3>
      </div>
      
      <div className="note-card-body">
        <p>{note.content || 'No content'}</p>
      </div>

      <div className="note-card-footer">
        <div className="note-meta">
          <small>Created: {formatDate(note.created_at)}</small>
          {note.updated_at && note.updated_at !== note.created_at && (
            <small>Updated: {formatDate(note.updated_at)}</small>
          )}
        </div>

        <div className="note-actions">
          <button 
            className="btn btn-edit"
            onClick={() => onEdit(note.id)}
            aria-label="Edit note"
          >
            ✏️ Edit
          </button>
          <button 
            className="btn btn-delete"
            onClick={() => onDelete(note.id)}
            aria-label="Delete note"
          >
            🗑️ Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default NoteCard;
