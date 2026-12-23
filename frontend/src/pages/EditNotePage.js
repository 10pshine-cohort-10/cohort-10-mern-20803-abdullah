import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import NoteForm from '../components/NoteForm';
import './EditNotePage.css';

function EditNotePage() {
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    fetchNote();
  }, [id]);

  const fetchNote = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/api/notes/${id}`);
      setNote(response.data.data);
      setError(null);
    } catch (err) {
      setError('Failed to load note. Please try again.');
      console.error('Error fetching note:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (noteData) => {
    try {
      setSaving(true);
      setError(null);
      await api.put(`/api/notes/${id}`, noteData);
      navigate('/notes');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update note. Please try again.');
      console.error('Error updating note:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    navigate('/notes');
  };

  if (loading) {
    return (
      <div className="edit-note-page">
        <div className="loading">
          <p>Loading note...</p>
        </div>
      </div>
    );
  }

  if (error && !note) {
    return (
      <div className="edit-note-page">
        <div className="error-message">
          <p>{error}</p>
          <button onClick={fetchNote}>Retry</button>
          <button onClick={() => navigate('/notes')}>Back to Notes</button>
        </div>
      </div>
    );
  }

  return (
    <div className="edit-note-page">
      <div className="page-header">
        <h1>✏️ Edit Note</h1>
      </div>

      {error && (
        <div className="error-message">
          <p>{error}</p>
        </div>
      )}

      {note && (
        <NoteForm
          initialData={note}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          loading={saving}
          submitButtonText="Update Note"
        />
      )}
    </div>
  );
}

export default EditNotePage;
