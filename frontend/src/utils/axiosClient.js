

// import axios from "axios";

// const isProd = window.location.hostname !== "localhost";

// const axiosClient = axios.create({
//   baseURL: isProd
//     ? "https://codeclan-backend.onrender.com"
//     : "http://localhost:3000",
//   withCredentials: true,
//   headers: { "Content-Type": "application/json" },
// });

// export default axiosClient;


import axios from "axios";

const axiosClient = axios.create({
  baseURL: "https://codeclan-backend.onrender.com",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 30000,
});

axiosClient.interceptors.request.use(
  (config) => {
    console.log("API REQUEST:", config.baseURL + config.url);
    return config;
  }
);

axiosClient.interceptors.response.use(
  (response) => {
    console.log("API RESPONSE:", response.status, response.data);
    return response;
  },
  (error) => {
    console.error("API ERROR:", error.message);
    console.error("API ERROR RESPONSE:", error.response?.data);
    return Promise.reject(error);
  }
);

export default axiosClient;


