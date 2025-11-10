import React, { useState, useEffect, useContext } from "react";
import UserBar from "./UserBar";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import { ThemeContext } from "../context/ThemeContext.jsx";

const ChatApp = () => {
  const [username, setUsername] = useState("Usama");
  const [messages, setMessages] = useState([]);
  const [room, setRoom] = useState("General");
  const { theme, toggleTheme } = useContext(ThemeContext);


  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await fetch(`http://127.0.0.1:8000/messages/${room}`);
        const data = await res.json();
        setMessages(data);
      } catch (err) {
        console.error("Error fetching messages:", err);
      }
    };

    fetchMessages(); 
    const interval = setInterval(fetchMessages, 2000); // fetch every 2 sec

    return () => clearInterval(interval);
  }, [room]);

  const handleSendMessage = async (text) => {
    if (!text.trim()) return;

    const message = {
      sender: username,
      text,
      room,
      created_at: new Date().toISOString(),
    };

    try {
      await fetch("http://127.0.0.1:8000/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(message),
      });
    } catch (err) {
      console.error("Error sending message:", err);
    }
  };

  return (
    <div className={`chat-container ${theme}`}>
      <UserBar username={username} room={room} setRoom={setRoom} setUsername={setUsername} />
      <button onClick={toggleTheme} className="theme-btn">
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>
      <MessageList messages={messages} />
      <MessageInput onSend={handleSendMessage} />
    </div>
  );
};

export default ChatApp;
