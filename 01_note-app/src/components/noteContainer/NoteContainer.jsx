import React from "react";
import Note from "../note/Note";

import "./NoteContainer.css";

const NoteContainer = ({ notes, deleteNote, updateText }) => {
  const reverArray = (arr) => {
    const array = [];
    for (let i = arr.length - 1; i >= 0; --i) {
      array.push(arr[i]);
    }

    return array;
  };

  const newNote = reverArray(notes);

  return (
    <div className="note-container">
      <h2>Notes</h2>

      <div className="note-container_notes custom-scroll">
        {newNote.map((item) => (
          <Note
            key={item.id}
            note={item}
            updateText={updateText}
            deleteNote={deleteNote}
          />
        ))}
      </div>
    </div>
  );
};

export default NoteContainer;
