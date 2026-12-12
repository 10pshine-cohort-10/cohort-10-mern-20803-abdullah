import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import NoteCard from '../components/NoteCard';
import './NotesPage.css';

function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/notes');
      setNotes(response.data.data);
      setError(null);
    } catch (err) {
      setError('Failed to load notes. Please try again.');
      console.error('Error fetching notes:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        await api.delete(`/api/notes/${id}`);
        setNotes(notes.filter(note => note.id !== id));
      } catch (err) {
        alert('Failed to delete note. Please try again.');
        console.error('Error deleting note:', err);
      }
    }
  };

  const handleEdit = (id) => {
    navigate(`/edit/${id}`);
  };

  return (
    <div className="notes-page">
      <div className="notes-header">
        <h1>📝 My Notes</h1>
        <button 
          className="btn btn-primary"
          onClick={() => navigate('/create')}
        >
          + Create Note
        </button>
      </div>

      {loading && (
        <div className="loading">
          <p>Loading notes...</p>
        </div>
      )}

      {error && (
        <div className="error-message">
          <p>{error}</p>
          <button onClick={fetchNotes}>Retry</button>
        </div>
      )}

      {!loading && !error && notes.length === 0 && (
        <div className="empty-state">
          <p>No notes yet. Create your first note!</p>
          <button 
            className="btn btn-primary"
            onClick={() => navigate('/create')}
          >
            Create Note
          </button>
        </div>
      )}

      {!loading && !error && notes.length > 0 && (
        <div className="notes-grid">
          {notes.map(note => (
            <NoteCard
              key={note.id}
              note={note}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default NotesPage;
