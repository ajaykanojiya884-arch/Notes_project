import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import NoteForm from '../components/NoteForm';
import MarkdownPreview from '../components/MarkdownPreview';
import '../styles/EditNote.css';

function EditNote({ notes, getNoteById, updateNote }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const foundNote = getNoteById(id);
    if (foundNote) {
      setNote(foundNote);
      setContent(foundNote.content);
      setLoading(false);
    } else {
      setLoading(false);
    }
  }, [id, getNoteById]);

  if (loading) {
    return (
      <div className="edit-page loading">
        <div className="loading-spinner">Loading...</div>
      </div>
    );
  }

  if (!note) {
    return (
      <div className="edit-page not-found">
        <div className="not-found-container">
          <h2>Note not found</h2>
          <p>The note you're looking for doesn't exist.</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            ← Back to Notes
          </button>
        </div>
      </div>
    );
  }

  const handleSave = (title, newContent) => {
    updateNote(note.id, title, newContent);
    navigate('/');
  };

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className="edit-page">
      <header className="edit-header">
        <button className="btn-back" onClick={handleBack} title="Back to notes list">
          ← Back
        </button>
        <h1>Edit Note</h1>
        <div style={{ width: '44px' }} /> {/* Spacer for centering */}
      </header>

      <main className="edit-container">
        {/* Left Panel: Form */}
        <div className="edit-form-panel">
          <NoteForm
            onSubmit={handleSave}
            onClose={handleBack}
            initialTitle={note.title}
            initialContent={note.content}
          />
        </div>

        {/* Right Panel: Preview */}
        <div className="edit-preview-panel">
          <MarkdownPreview content={note.content} />
        </div>
      </main>
    </div>
  );
}

export default EditNote;
