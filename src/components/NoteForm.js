import React, { useState, useEffect } from 'react';
import '../styles/NoteForm.css';

function NoteForm({ onSubmit, onClose, initialTitle = '', initialContent = '' }) {
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setTitle(initialTitle);
    setContent(initialContent);
  }, [initialTitle, initialContent]);

  const validateForm = () => {
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!content.trim()) {
      newErrors.content = 'Content is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      onSubmit(title, content);
      setTitle('');
      setContent('');
      setErrors({});
    }
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <h2 className="form-title">
        {initialTitle ? '✏️ Edit Note' : '📝 New Note'}
      </h2>

      <div className="form-group">
        <label htmlFor="title" className="form-label">
          Title <span className="required">*</span>
        </label>
        <input
          id="title"
          type="text"
          className={`form-input ${errors.title ? 'error' : ''}`}
          placeholder="Enter note title..."
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (errors.title) setErrors({ ...errors, title: '' });
          }}
          autoFocus
        />
        {errors.title && <span className="error-message">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="content" className="form-label">
          Content <span className="required">*</span>
          <span className="hint">(Supports Markdown)</span>
        </label>
        <textarea
          id="content"
          className={`form-textarea ${errors.content ? 'error' : ''}`}
          placeholder="Write your note here... Markdown is supported!"
          value={content}
          onChange={(e) => {
            setContent(e.target.value);
            if (errors.content) setErrors({ ...errors, content: '' });
          }}
          rows="8"
        />
        {errors.content && <span className="error-message">{errors.content}</span>}
        <span className="char-count">{content.length} characters</span>
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onClose}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          {initialTitle ? 'Update Note' : 'Create Note'}
        </button>
      </div>
    </form>
  );
}

export default NoteForm;
