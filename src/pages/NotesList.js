import React, { useState } from 'react';
import NoteForm from '../components/NoteForm';
import NoteCard from '../components/NoteCard';
import Search from '../components/Search';
import '../styles/NotesList.css';

function NotesList({ notes, allNotes, searchTerm, setSearchTerm, addNote, deleteNote, totalNotes }) {
  const [showForm, setShowForm] = useState(false);

  const handleAddNote = (title, content) => {
    addNote(title, content);
    setShowForm(false);
  };

  return (
    <div className="notes-list-page">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <h1>📝 My Notes</h1>
          <p className="subtitle">Organize your thoughts</p>
        </div>
        <button
          className="btn btn-primary btn-lg"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? '✕ Cancel' : '+ New Note'}
        </button>
      </header>

      {/* Main Container */}
      <main className="main-container">
        {/* Left Panel: Form & Search */}
        <aside className="sidebar">
          {showForm && (
            <div className="form-wrapper">
              <NoteForm onSubmit={handleAddNote} onClose={() => setShowForm(false)} />
            </div>
          )}

          {!showForm && (
            <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} totalNotes={totalNotes} />
          )}
        </aside>

        {/* Right Panel: Notes */}
        <section className="notes-panel">
          {/* Stats */}
          <div className="stats">
            <span>{notes.length} note{notes.length !== 1 ? 's' : ''}</span>
            {searchTerm && <span className="separator">•</span>}
            {searchTerm && <span>Filtered from {allNotes.length} total</span>}
          </div>

          {/* Notes Grid or Empty State */}
          {notes.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📭</div>
              <h2>{searchTerm ? 'No notes found' : 'No notes yet'}</h2>
              <p>
                {searchTerm
                  ? 'Try a different search term'
                  : 'Click "New Note" to create your first note'}
              </p>
            </div>
          ) : (
            <div className="notes-grid">
              {notes.map(note => (
                <NoteCard
                  key={note.id}
                  note={note}
                  onDelete={deleteNote}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default NotesList;
