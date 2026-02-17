import React from 'react';
import '../styles/Search.css';

function Search({ searchTerm, setSearchTerm, totalNotes }) {
  return (
    <div className="search-component">
      <div className="search-container">
        <input
          type="text"
          className="search-input"
          placeholder="Search notes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          title="Search by title or content"
        />
        {searchTerm && (
          <button
            className="search-clear"
            onClick={() => setSearchTerm('')}
            title="Clear search"
          >
            ✕
          </button>
        )}
        <span className="search-icon">🔍</span>
      </div>
      
      <div className="search-info">
        <p className="info-text">
          <strong>{totalNotes}</strong> note{totalNotes !== 1 ? 's' : ''}
        </p>
        <p className="info-hint">Click a note to view its full content</p>
      </div>
    </div>
  );
}

export default Search;
