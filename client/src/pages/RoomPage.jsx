import React from "react";
import { useSocket } from "../context/SocketProvider";
import { useEffect } from "react";
import { useCallback } from "react";
import { useState } from "react";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";

const RoomPage = () => {
  const socket = useSocket();
  const [remoteSocketId, setRemoteSocketId] = useState(null);
  const [myStream, setMyStream] = useState(null);
  const videoRef = useRef(null);
  const navigate = useNavigate();

  const handleUserJoined = useCallback(
    (data) => {
      console.log("User joined room:", data);
      setRemoteSocketId(data.socketId);
    },
    [socket]
  );

  useEffect(() => {
    socket.on("userJoined", handleUserJoined);

    return () => {
      socket.off("userJoined", handleUserJoined);
    };
  }, [socket]);

  useEffect(() => {
    if (videoRef.current && myStream) {
      videoRef.current.srcObject = myStream;
    }
  }, [myStream]);

  const handleStartVideoChat = useCallback(async () => {
    console.log("Starting video chat with:", remoteSocketId);
    const stream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: true,
    });

    console.log("Local stream:", stream);
    setMyStream(stream);
  }, []);

  return (
    <div>
      <h1>Room Page</h1>
      <button onClick={() => navigate("/")}>Home Page</button>
      {remoteSocketId ? (
        <>
          <p>Remote user connected with socket ID: {remoteSocketId}</p>
          <button onClick={handleStartVideoChat}>Start Video Chat</button>
        </>
      ) : (
        <p>No remote user connected yet.</p>
      )}
      {myStream && (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          style={{ width: "300px", height: "300px", border: "1px solid #ccc" }}
        />
      )}
    </div>
  );
};

export default RoomPage;
