import React, { useState } from 'react';
import './SearchBar.css';

const SearchBar = ({ onSearch, onFilter, onClear }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [sortBy, setSortBy] = useState('created_at');
  const [sortOrder, setSortOrder] = useState('DESC');
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  const handleApplyFilters = () => {
    onFilter({
      dateFrom,
      dateTo,
      sortBy,
      sortOrder
    });
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setDateFrom('');
    setDateTo('');
    setSortBy('created_at');
    setSortOrder('DESC');
    setShowFilters(false);
    onClear();
  };

  const hasActiveFilters = searchTerm || dateFrom || dateTo || sortBy !== 'created_at' || sortOrder !== 'DESC';

  return (
    <div className="search-bar-container">
      <div className="search-row">
        <div className="search-input-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search notes by title or content..."
            value={searchTerm}
            onChange={handleSearch}
          />
          {searchTerm && (
            <button 
              className="clear-search-btn"
              onClick={() => {
                setSearchTerm('');
                onSearch('');
              }}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        <button
          className={`filter-toggle-btn ${showFilters ? 'active' : ''}`}
          onClick={() => setShowFilters(!showFilters)}
        >
          <span className="filter-icon">⚙️</span>
          Filters
          {hasActiveFilters && <span className="active-indicator">●</span>}
        </button>

        {hasActiveFilters && (
          <button
            className="clear-all-btn"
            onClick={handleClearFilters}
          >
            Clear All
          </button>
        )}
      </div>

      {showFilters && (
        <div className="filters-panel">
          <div className="filter-group">
            <label htmlFor="dateFrom">From Date:</label>
            <input
              type="date"
              id="dateFrom"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <label htmlFor="dateTo">To Date:</label>
            <input
              type="date"
              id="dateTo"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <label htmlFor="sortBy">Sort By:</label>
            <select
              id="sortBy"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="created_at">Date Created</option>
              <option value="updated_at">Date Modified</option>
              <option value="title">Title (A-Z)</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="sortOrder">Order:</label>
            <select
              id="sortOrder"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="DESC">Newest First</option>
              <option value="ASC">Oldest First</option>
            </select>
          </div>

          <button
            className="apply-filters-btn"
            onClick={handleApplyFilters}
          >
            Apply Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
