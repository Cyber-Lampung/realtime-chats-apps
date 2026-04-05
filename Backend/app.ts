import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import morgan from "morgan";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
dotenv.config();

const app = express();
const httpServer = createServer(app);
app.use(express.json());
app.use(morgan("dev"));
app.use(
  cors({
    origin: [
      "http://localhost:5173", // Vite default port
      "http://localhost:3000", // Alternative port
      "http://localhost:4173", // Vite preview port
      process.env.FRONTEND_URL || "http://localhost:5173",
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
app.use(cookieParser());

// untuk routes
import auth from "./src/routes/auth.route";
import chatRoute from "./src/routes/chat.route";

app.use("/api", auth);
app.use("/api/v1", chatRoute);

// untuk logic socket.io
const io = new Server(httpServer, {
  cors: {
    origin: [
      "http://localhost:5173",
      "http://localhost:3000",
      "http://localhost:4173",
      process.env.FRONTEND_URL || "http://localhost:5173",
    ],
    credentials: true,
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  // join room
  socket.on("register", (userId) => {
    socket.join(userId);
    console.log("join room: " + userId);
  });

  // terima dari frontend
  socket.on("private_message", (data) => {
    const { sendId, targetId, message } = data;
    console.log(targetId);

    io.to(targetId).emit("test", data);
  });

  socket.on("disconnect", () => {
    console.log("disconnect", socket.id);
  });
});

export default httpServer;
