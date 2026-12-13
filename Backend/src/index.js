// // // server.js
// // const express = require("express");
// // const app = express();
// // require("dotenv").config();
// // const cors = require("cors");
// // const path = require("path");
// // const cookieParser = require("cookie-parser");

// // // DB & Redis
// // const main = require("./config/db");
// // const redisClient = require("./config/redis");

// // // Routers
// // const authRouter = require("./routes/userAuth");
// // const problemRouter = require("./routes/problemCreator");
// // const submitRouter = require("./routes/submit");
// // const aiRouter = require("./routes/aiChatting")
// // const videoRouter = require("./routes/videoCreater");
// // const contestRouter = require("./routes/contestRoute");
// // const discussRouter = require("./routes/discussRoute");
      

// // // Middleware
// // // app.use(cors({
    
// // //     origin: "https://codeclan.onrender.com" || "http://localhost:5173", // frontend URL
// // //     // origin: 'http://localhost:5173', // frontend URL
// // //     credentials: true,
// // // }));

// // const allowedOrigins = [
// //   "https://codeclan.onrender.com",
// //   "http://localhost:5173",
// // ];

// // app.use(cors({
// //   origin: (origin, callback) => {
// //     if (!origin) return callback(null, true); // allow server-to-server / Postman

// //     if (allowedOrigins.includes(origin)) {
// //       return callback(null, true);
// //     }

// //     return callback(null, false); // IMPORTANT: don't throw
// //   },
// //   credentials: true,
// // }));


// // app.use(express.json());
// // app.use(cookieParser());

// // app.use(express.urlencoded({ extended: true }));


// // // API Routes
// // app.use("/user", authRouter);
// // app.use("/problem", problemRouter);
// // app.use("/submission", submitRouter);
// // app.use("/ai",aiRouter);
// // app.use("/video",videoRouter);
// // app.use("/contest", contestRouter);
// // app.use("/discuss", discussRouter);

// // app.get('/',(req,res)=>{
// //     res.send({
// //         activeStatus:true,
// //         error:false
// //     })
// // })




// // // Serve React frontend (for production build)
// // // app.use(express.static(path.join(__dirname, "client/build")));

// // // Catch-all route for React Router
// // // app.get("*", (req, res) => {
// // //     res.sendFile(path.resolve(__dirname, "client/build", "index.html"));
// // // });

// // // Initialize DB + Redis + Server
// // const initializeConnection = async () => {
// //     try {
// //         await Promise.all([main(), redisClient.connect()]);
// //         console.log("Connected to DB and Redis");

// //         app.listen(process.env.PORT, () => {
// //             console.log(`Server listening on port ${process.env.PORT}`);
// //         });
// //     } catch (err) {
// //         console.log("Error Occurred:", err);
// //     }
// // };

// // initializeConnection();

// // server.js
// const express = require("express");
// const app = express();
// require("dotenv").config();
// const cors = require("cors");
// const path = require("path");
// const cookieParser = require("cookie-parser");

// // DB & Redis
// const main = require("./config/db");
// const redisClient = require("./config/redis");

// // Routers
// const authRouter = require("./routes/userAuth");
// const problemRouter = require("./routes/problemCreator");
// const submitRouter = require("./routes/submit");
// const aiRouter = require("./routes/aiChatting");
// const videoRouter = require("./routes/videoCreater");
// const contestRouter = require("./routes/contestRoute");
// const discussRouter = require("./routes/discussRoute");

// // CORS
// const allowedOrigins = [
//   "https://codeclan.onrender.com",
//   "http://localhost:5173",
// ];

// app.use(cors({
//   origin: (origin, callback) => {
//     if (!origin) return callback(null, true); // Postman / server-to-server

//     if (allowedOrigins.includes(origin)) {
//       return callback(null, true);
//     }

//     console.warn(`🚫 CORS blocked origin: ${origin}`);
//     return callback(null, false);
//   },
//   credentials: true,
// }));

// app.use(express.json());
// app.use(cookieParser());
// app.use(express.urlencoded({ extended: true }));

// // Health check
// app.get("/", (req, res) => {
//   res.json({ activeStatus: true, error: false });
// });

// // API Routes
// app.use("/user", authRouter);
// app.use("/problem", problemRouter);
// app.use("/submission", submitRouter);
// app.use("/ai", aiRouter);
// app.use("/video", videoRouter);
// app.use("/contest", contestRouter);
// app.use("/discuss", discussRouter);

// // 404 fallback (JSON)
// app.use((req, res) => {
//   res.status(404).json({
//     error: true,
//     message: `Route ${req.method} ${req.path} not found`,
//   });
// });

// // Global error handler
// app.use((err, req, res, next) => {
//   console.error("🔥 Server error:", err.stack);
//   res.status(err.status || 500).json({
//     error: true,
//     message:
//       process.env.NODE_ENV === "production"
//         ? "Internal server error"
//         : err.message,
//   });
// });

// // Init DB + Redis + start
// const initializeConnection = async () => {
//   try {
//     await Promise.all([main(), redisClient.connect()]);
//     console.log("Connected to DB and Redis");

//     app.listen(process.env.PORT || 5000, () => {
//       console.log(`Server listening on port ${process.env.PORT || 5000}`);
//     });
//   } catch (err) {
//     console.log("Error Occurred:", err);
//   }
// };

// initializeConnection();


// server.js
const express = require("express");
const http = require("http");              // <-- add
const { Server } = require("socket.io");   // <-- add
const app = express();
require("dotenv").config();
const cors = require("cors");
const path = require("path");
const cookieParser = require("cookie-parser");

// ... DB, Redis, routers unchanged ...

const allowedOrigins = [
  "https://codeclan.onrender.com",
  "http://localhost:5173",
];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) return callback(null, true);
    console.warn(`🚫 CORS blocked origin: ${origin}`);
    return callback(null, false);
  },
  credentials: true,
}));

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

// ... health check + routes + 404 + error handler unchanged ...

// ---- NEW: HTTP server + Socket.io ----
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: allowedOrigins,     // same list as Express
    methods: ["GET", "POST"],
    credentials: true,
  },
});

io.on("connection", (socket) => {
  console.log("Socket connected:", socket.id);

  // wire up your events here, e.g.
  // socket.on("join-room", (room) => socket.join(room));
  // socket.on("send-message", (msg) => io.to(msg.room).emit("receive-message", msg));

  socket.on("disconnect", () => {
    console.log("Socket disconnected:", socket.id);
  });
});

// ---- start using `server`, not `app` ----
const initializeConnection = async () => {
  try {
    await Promise.all([main(), redisClient.connect()]);
    console.log("Connected to DB and Redis");

    const PORT = process.env.PORT || 5000;
    server.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (err) {
    console.log("Error Occurred:", err);
  }
};

initializeConnection();
