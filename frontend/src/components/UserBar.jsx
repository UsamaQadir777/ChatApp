import React from "react";
import { FaUser } from "react-icons/fa";
import "../App.css";

const UserBar = ({ username, room, setRoom, setUsername }) => {
  return (
    <div className="user-bar">
      <div className="user-section">
        <FaUser className="user-icon" />
        <input
          className="name-input"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter your name"
        />
      </div>

      <div className="room-section">
        <label className="room-label">Room:</label>
        <select
          value={room}
          onChange={(e) => setRoom(e.target.value)}
          className="room-select"
        >
          <option value="General">General</option>
          <option value="Friends">Friends</option>
          <option value="Work">Work</option>
        </select>
      </div>
    </div>
  );
};

export default UserBar;
