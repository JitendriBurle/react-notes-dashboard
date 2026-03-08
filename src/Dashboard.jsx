import React, { useState, useEffect, useRef, useContext } from 'react';
import { NotesContext } from './NotesContext';

const Dashboard = () => {
  const { notes, addNote, totalNotesCount } = useContext(NotesContext);

  const [text, setText] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const inputField = useRef(null);

  useEffect(() => {
    inputField.current.focus();
  }, []);

  const handleBtnClick = () => {
    if (text === '') return;
    addNote(text);
    setText('');
  };

  return (
    <div className="container">
      <h1>My Notes</h1>
      <p>Total: {totalNotesCount}</p>

      <div className="input-area">
        <input 
          ref={inputField} 
          value={text} 
          onChange={(e) => setText(e.target.value)} 
          placeholder="Type something..."
        />
        <button onClick={handleBtnClick}>Add</button>
      </div>

      <div className="list">
        {notes.map((note) => (
          <div 
            key={note.id}
            onClick={() => setSelectedId(note.id)}
            className={`note-card ${selectedId === note.id ? 'highlight' : ''}`}
          >
            {note.text}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
