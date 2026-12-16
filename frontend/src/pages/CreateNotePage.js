import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import NoteForm from '../components/NoteForm';
import './CreateNotePage.css';

function CreateNotePage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (noteData) => {
    try {
      setLoading(true);
      setError(null);
      await api.post('/api/notes', noteData);
      navigate('/notes');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create note. Please try again.');
      console.error('Error creating note:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/notes');
  };

  return (
    <div className="create-note-page">
      <div className="page-header">
        <h1>✏️ Create New Note</h1>
      </div>

      {error && (
        <div className="error-message">
          <p>{error}</p>
        </div>
      )}

      <NoteForm
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        loading={loading}
      />
    </div>
  );
}

export default CreateNotePage;
