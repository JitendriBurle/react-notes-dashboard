import React, { createContext, useState, useEffect, useMemo } from 'react';

export const NotesContext = createContext();

export const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState(() => {
    const savedData = localStorage.getItem('my-notes');
    return savedData ? JSON.parse(savedData) : [];
  });

  useEffect(() => {
    localStorage.setItem('my-notes', JSON.stringify(notes));
  }, [notes]);

  const totalNotesCount = useMemo(() => {
    return notes.length;
  }, [notes]);

  const addNote = (text) => {
    const newNote = { id: Date.now(), text: text };
    setNotes([...notes, newNote]);
  };

  return (
    <NotesContext.Provider value={{ notes, addNote, totalNotesCount }}>
      {children}
    </NotesContext.Provider>
  );
};
