import { useCallback } from "react";
import { useState } from "react";
import { useSocket } from "../context/SocketProvider";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const LobbyScreen = () => {
  const [userInput, setUserInput] = useState({ email: "", room: "" });

  const navigate = useNavigate();

  const socket = useSocket();

  console.log("socket", socket);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserInput((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    socket.on("joinRoom", handleJoinRoom);

    return () => {
      socket.off("joinRoom", handleJoinRoom);
    };
  }, [socket]);

  const handleJoinRoom = useCallback(
    (data) => {
      const { email, room } = data;
      console.log("User joined room from BE:", data);
      navigate(`/room/${room}`);
    },
    [socket]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedInput = {
      email: userInput.email.trim(),
      room: userInput.room.trim(),
    };
    console.log("userInput", trimmedInput);
    socket.emit("joinRoom", trimmedInput);
  };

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
