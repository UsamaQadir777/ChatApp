import React, { useEffect, useRef } from "react";
import "../App.css"; 

const MessageList = ({ messages }) => {
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div ref={listRef} className="message-list">
      {messages.length === 0 && (
        <div className="empty-message">No messages in this room yet.</div>
      )}
      {messages.map((msg, i) => (
        <div key={i} className="message-item">
          <strong className="message-sender">{msg.sender}:</strong>
          <span className="message-text">{msg.text}</span>
        </div>
      ))}
    </div>
  );
};

export default MessageList;
