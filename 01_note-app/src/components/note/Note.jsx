import React from "react";
import "./Note.css";

import deleteIcon from "../../assets/delete.png";

// let timer = 500,
//   timeout;

const Note = ({ note, deleteNote, updateText }) => {
  const formatDate = (value) => {
    if (!value) return "";

    const date = new Date(value);

    const monthName = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    let hrs = date.getHours();
    hrs = hrs ? hrs : "12";
    let amPm = hrs > 12 ? "PM" : "AM";
    hrs = hrs > 12 ? (hrs = 24 - hrs) : hrs;

    let min = date.getMinutes();
    min = min < 10 ? "0" + min : min;

    let day = date.getDate();

    const month = monthName[date.getMonth()];

    return `${hrs} : ${min}  ${amPm} ${day} ${month}`;
  };

  // const debounce = (func) => {
  //   clearTimeout(timeout);
  //   timeout = setTimeout(func, timer);
  // };

  // updateText = (text, id) => {
  //   debounce(() => updateText(text, id));
  // };

  return (
    <div className="note" style={{ backgroundColor: note.color }}>
      <textarea
        className="note_text"
        defaultValue={note.text}
        onChange={(event) => updateText(event.target.value, note.id)}
      ></textarea>
      <div className="note_footer">
        <p>{formatDate(note.time)}</p>
        <img
          src={deleteIcon}
          alt="Delete"
          onClick={() => deleteNote(note.id)}
        />
      </div>
    </div>
  );
};

export default Note;
