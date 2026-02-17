import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import NotesList from './pages/NotesList';
import EditNote from './pages/EditNote';
import './styles/App.css';

function App() {
  const [notes, setNotes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Load notes from localStorage on component mount
  useEffect(() => {
    const savedNotes = localStorage.getItem('notes');
    if (savedNotes) {
      try {
        setNotes(JSON.parse(savedNotes));
      } catch (error) {
        console.error('Error loading notes from localStorage:', error);
      }
    }
  }, []);

  // Save notes to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  // Create a new note
  const addNote = (title, content) => {
    const newNote = {
      id: Date.now(),
      title: title.trim() || 'Untitled Note',
      content,
      createdAt: new Date().toLocaleString(),
      updatedAt: new Date().toLocaleString()
    };
    setNotes([newNote, ...notes]);
    return newNote.id;
  };

  // Update an existing note
  const updateNote = (id, title, content) => {
    setNotes(notes.map(note =>
      note.id === id
        ? {
            ...note,
            title: title.trim() || 'Untitled Note',
            content,
            updatedAt: new Date().toLocaleString()
          }
        : note
    ));
  };

  // Delete a note
  const deleteNote = (id) => {
    if (window.confirm('Are you sure you want to delete this note? This action cannot be undone.')) {
      setNotes(notes.filter(note => note.id !== id));
      return true;
    }
    return false;
  };

  // Get a note by ID
  const getNoteById = (id) => {
    return notes.find(note => note.id === parseInt(id));
  };

  // Filter notes based on search term
  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Router>
      <div className="app">
        <Routes>
          <Route
            path="/"
            element={
              <NotesList
                notes={filteredNotes}
                allNotes={notes}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                addNote={addNote}
                deleteNote={deleteNote}
                totalNotes={notes.length}
              />
            }
          />
          <Route
            path="/edit/:id"
            element={<EditNote notes={notes} getNoteById={getNoteById} updateNote={updateNote} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
