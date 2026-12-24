import React, { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../services/api';
import NoteForm from '../components/NoteForm';
import './CreateNotePage.css';

function CreateNotePage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const templates = useMemo(() => ({
    blank: { title: '', content: '' },
    todo: { title: 'To-do', content: '- \n- \n- ' },
    essay: { title: 'Essay Notes', content: 'Outline\n\n1. \n2. \n3. ' },
    daily: { title: 'Daily Reflection', content: 'Today I...\n\nTomorrow I will...' },
  }), []);
  const initialData = templates[searchParams.get('type')] || templates.blank;

  const handleSubmit = async (noteData) => {
    try {
      setLoading(true);
      setError(null);
      await api.post('/notes', noteData);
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
        <h1>Create New Note</h1>
      </div>

      {error && (
        <div className="error-message">
          <p>{error}</p>
        </div>
      )}

      <NoteForm
        key={searchParams.get('type') || 'blank'}
        initialData={initialData}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        loading={loading}
      />
    </div>
  );
}

export default CreateNotePage;
