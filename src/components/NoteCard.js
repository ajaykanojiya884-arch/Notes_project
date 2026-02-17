import React from 'react';
import { useNavigate } from 'react-router-dom';
import { marked } from 'marked';
import '../styles/NoteCard.css';

function NoteCard({ note, onDelete }) {
  const navigate = useNavigate();

  const handleEdit = () => {
    navigate(`/edit/${note.id}`);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (onDelete(note.id)) {
      // Note was deleted successfully
    }
  };

  // Get plain text preview (remove markdown)
  const getPreview = (content) => {
    let text = content.replace(/[#*_`\[\]()]/g, '').trim();
    return text.substring(0, 80) + (text.length > 80 ? '...' : '');
  };

  // Check if content has markdown
  const hasMarkdown = /[#*_`\-\[\]]/.test(note.content);

  return (
    <div className="note-card" onClick={handleEdit}>
      <div className="note-card-header">
        <h3 className="note-title">{note.title}</h3>
        <div className="note-actions" onClick={(e) => e.stopPropagation()}>
          <button
            className="btn-icon btn-edit"
            onClick={handleEdit}
            title="Edit note"
          >
            ✏️
          </button>
          <button
            className="btn-icon btn-delete"
            onClick={handleDelete}
            title="Delete note"
          >
            🗑️
          </button>
        </div>
      </div>

      <div className="note-preview">
        {note.content ? getPreview(note.content) : 'No content'}
      </div>

      <div className="note-footer">
        <span className="note-date">{note.updatedAt}</span>
        {hasMarkdown && <span className="markdown-badge">Markdown</span>}
      </div>
    </div>
  );
}

export default NoteCard;
