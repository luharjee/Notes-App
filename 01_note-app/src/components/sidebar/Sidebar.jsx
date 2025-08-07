import React, { useState } from "react";

import plusIcon from "../../assets/plus.png";

import "./Sidebar.css";

const Sidebar = ({ addNote }) => {
  const colors = ["#fe9b72", "#fec971", "#00d4fe", "#b693fd", "#e4ee91"];

  const [isListOpen, setIsListOpen] = useState(false);

  return (
    <div className="sidebar">
      <img
        src={plusIcon}
        alt="Add"
        onClick={() => setIsListOpen(!isListOpen)}
      />
      <ul
        className={`sidebar_list  ${isListOpen ? "sidebar_list_active" : ""}`}
      >
        {colors.map((item, index) => (
          <li
            className="sidebar_list_item"
            key={index}
            style={{ backgroundColor: item }}
            onClick={() => addNote(item)}
          />
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
