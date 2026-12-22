import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import NoteCard from '../components/NoteCard';
import SearchBar from '../components/SearchBar';
import './NotesPage.css';

function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalNotes, setTotalNotes] = useState(0);
  const [filters, setFilters] = useState({
    search: '',
    dateFrom: '',
    dateTo: '',
    sortBy: 'created_at',
    sortOrder: 'DESC'
  });
  const navigate = useNavigate();

  const fetchNotes = useCallback(async () => {
    try {
      setLoading(true);
      
      // Build query parameters
      const params = new URLSearchParams();
      if (filters.search) params.append('search', filters.search);
      if (filters.dateFrom) params.append('dateFrom', filters.dateFrom);
      if (filters.dateTo) params.append('dateTo', filters.dateTo);
      if (filters.sortBy) params.append('sortBy', filters.sortBy);
      if (filters.sortOrder) params.append('sortOrder', filters.sortOrder);
      
      const queryString = params.toString();
      const url = queryString ? `/notes?${queryString}` : '/notes';
      
      const response = await api.get(url);
      setNotes(response.data.data);
      setTotalNotes(response.data.total || response.data.count);
      setError(null);
    } catch (err) {
      setError('Failed to load notes. Please try again.');
      console.error('Error fetching notes:', err);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const handleSearch = (searchTerm) => {
    setFilters(prev => ({ ...prev, search: searchTerm }));
  };

  const handleFilter = (filterOptions) => {
    setFilters(prev => ({ ...prev, ...filterOptions }));
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      dateFrom: '',
      dateTo: '',
      sortBy: 'created_at',
      sortOrder: 'DESC'
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        await api.delete(`/notes/${id}`);
        setNotes(notes.filter(note => note.id !== id));
        setTotalNotes(prev => prev - 1);
      } catch (err) {
        alert('Failed to delete note. Please try again.');
        console.error('Error deleting note:', err);
      }
    }
  };

  const handleEdit = (id) => {
    navigate(`/edit/${id}`);
  };

  const hasActiveFilters = filters.search || filters.dateFrom || filters.dateTo || 
                          filters.sortBy !== 'created_at' || filters.sortOrder !== 'DESC';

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

      <SearchBar
        onSearch={handleSearch}
        onFilter={handleFilter}
        onClear={handleClearFilters}
      />

      {totalNotes > 0 && (
        <div className="results-info">
          <p>
            Showing <strong>{notes.length}</strong> of <strong>{totalNotes}</strong> notes
            {hasActiveFilters && ' (filtered)'}
          </p>
        </div>
      )}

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

      {!loading && !error && notes.length === 0 && !hasActiveFilters && (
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

      {!loading && !error && notes.length === 0 && hasActiveFilters && (
        <div className="empty-state">
          <p>No notes found matching your search criteria.</p>
          <button 
            className="btn btn-secondary"
            onClick={handleClearFilters}
          >
            Clear Filters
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
