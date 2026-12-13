

import axios from "axios";

const isProd = window.location.hostname !== "localhost";

const axiosClient = axios.create({
  baseURL: isProd
    ? "https://codeclan-backend.onrender.com"
    : "http://localhost:3000",
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

export default axiosClient;



