import React from "react";
import { useCallback } from "react";
import { useState } from "react";

const LobbyScreen = () => {
  const [userInput, setUserInput] = useState({ email: "", room: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserInput((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    console.log("userInput", userInput);
  }, []);

  return (
    <div>
      <h1>Lobby Screen</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="email-input">Email:</label>
        <input
          type="email"
          placeholder="Enter your email"
          id="email-input"
          value={userInput.email}
          onChange={handleChange}
          name="email"
        />
        <br />
        <label htmlFor="room-input">Room:</label>
        <input
          type="text"
          placeholder="Enter room name"
          id="room-input"
          value={userInput.room}
          onChange={handleChange}
          name="room"
        />
        <br />
        <button type="submit">Join Room</button>
      </form>
    </div>
  );
};

export default LobbyScreen;
