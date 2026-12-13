// frontend/src/socket.js
import { io } from "socket.io-client";

const isProd = window.location.hostname !== "localhost";

export const socket = io(
  isProd
    ? "https://codeclan-backend.onrender.com"
    : "http://localhost:3000",   // <-- 3000, not 5173
  { withCredentials: true }
);