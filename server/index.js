import { Server } from "socket.io";

const io = new Server(3000, {
  cors: true,
});

const emailToSocketMap = new Map();
const socketIdToEmailMap = new Map();

io.on("connection", (socket) => {
  console.log("a user connected", socket.id);
  socket.on("disconnect", () => {
    console.log("user disconnected", socket.id);
  });
  socket.on("joinRoom", (data) => {
    console.log("user joined room", { ...data, socketId: socket.id });
    emailToSocketMap.set(data.email, socket.id);
    socketIdToEmailMap.set(socket.id, data.email);
    io.to(data.room).emit("userJoined", {
      email: data.email,
      socketId: socket.id,
    });
    socket.join(data.room);
    io.to(socket.id).emit("joinRoom", { ...data, socketId: socket.id });
  });
});
