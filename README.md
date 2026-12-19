# CodeClan

CodeClan is a full-stack coding practice platform in the style of LeetCode. Users solve DSA problems in an in-browser editor, compete in timed contests, discuss solutions, and get help from an AI tutor. Admins manage problems, contests and solution videos from a built-in admin panel.

## Features

- **Problems**: browse and filter by difficulty, tag and company; write code in a Monaco editor; **Run** and **Submit** against test cases; per-problem submission history
- **Languages**: C, C++, Java, JavaScript, Python (executed through Judge0)
- **Contests**: register, solve problems while a contest is live, and see a live leaderboard
- **AI tutor**: problem-aware hints, code review and explanations (Google Gemini), plus a general "ask" chat
- **Discussions**: posts with tags, upvotes and downvotes, pinned and trending lists
- **Dashboard**: points, solve streaks, accuracy, activity history and global rank
- **Solution videos**: admin-uploaded video editorials (Cloudinary)
- **Accounts**: email and password sign-up, password reset by email, profile with social links
- **Admin panel**: create, update and delete problems, contests and videos; manage users

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, Redux Toolkit, React Router 7, Tailwind CSS 4, DaisyUI, MUI, Framer Motion, Monaco Editor, React Hook Form + Zod |
| Backend | Node.js, Express 5, Mongoose (MongoDB), Redis, JWT in httpOnly cookies, bcrypt |
| Services | Judge0 CE via RapidAPI (code execution), Google Gemini (AI), Cloudinary (video), Gmail SMTP via Nodemailer (password reset email) |

## Project structure

```
CodeClan-Website/
├── Backend/
│   └── src/
│       ├── index.js          # Express app, CORS, routes, startup
│       ├── config/           # MongoDB and Redis connections
│       ├── controllers/      # auth, problems, submissions, contests, discussions, AI, video
│       ├── middleware/       # userMiddleware (login) and adminMiddleware (admin role)
│       ├── models/           # users, problem, submission, contest, discuss, solutionVideo
│       ├── routes/           # one router per feature area
│       └── utils/            # Judge0 helpers, validators
└── frontend/
    └── src/
        ├── App.jsx           # routes and auth guards
        ├── features/         # Redux store and auth slice
        ├── utils/axiosClient.js
        ├── pages/            # Home, auth pages, discussions, nav pages (problems, contests, chat...)
        └── Components/       # editor page, dashboard, admin panel, layout pieces
```

## Prerequisites

- Node.js 20.19 or newer (required by Mongoose 9 and Vite 7) and npm
- A MongoDB database (local or Atlas)
- A Redis instance (used to block logged-out tokens)
- Accounts and keys for the external services:
  - [Judge0 CE on RapidAPI](https://rapidapi.com/judge0-official/api/judge0-ce) for running code
  - [Google AI Studio](https://aistudio.google.com/) for a Gemini API key
  - [Cloudinary](https://cloudinary.com/) for video uploads
  - A Gmail account with an [app password](https://support.google.com/accounts/answer/185833) for reset emails

## Setup

### 1. Clone

```bash
git clone https://github.com/savigurjar/CodeClan-Website.git
cd CodeClan-Website
```

### 2. Backend

```bash
cd Backend
npm install
```

Create `Backend/.env`:

```env
# Server
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

# Database and cache
CONNECT_DB=mongodb+srv://<user>:<password>@<cluster>/<db>
REDIS_PASS=<redis password>

# Auth
JWT_KEY=<long random string>

# Email (password reset)
EMAIL_USER=<gmail address>
EMAIL_PASS=<gmail app password>

# AI
GEMINI_KEY=<gemini api key>

# Video uploads
CLOUDINARY_CLOUD_NAME=<cloud name>
CLOUDINARY_API_KEY=<api key>
CLOUDINARY_API_SECRET=<api secret>
```

Start the server:

```bash
node src/index.js
```

The API listens on `http://localhost:3000`. A health check is available at `GET /`.

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

The app runs on `http://localhost:5173`. In development it talks to `http://localhost:3000`; on any other hostname it uses the deployed backend URL set in `frontend/src/utils/axiosClient.js`.

### 4. Create the first admin

`POST /user/admin/register` requires an existing admin, so the first admin has to be promoted by hand. Sign up normally, then in MongoDB set that user's `role` field to `"admin"`. Log out and back in so the new role is in your session.

## API overview

| Prefix | Purpose |
|---|---|
| `/user` | register, login, logout, profile, stats, rank, password change and reset, admin user management |
| `/problem` | list, fetch, create, update, delete problems; solved problems; submission history per problem |
| `/submission` | `run` and `submit` code for a problem |
| `/contest` | list, create, update, delete contests; register; submit; leaderboard |
| `/discuss` | posts, votes, pinned and trending lists, stats |
| `/ai` | `chat` (problem-aware tutor) and `ask` (general mentor) |
| `/video` | admin video upload signatures, metadata and deletion |

Authentication uses a JWT stored in an httpOnly cookie, so API clients must send credentials and the frontend origin must be listed in the CORS allow-list in `Backend/src/index.js`.

## Deployment notes

- Allowed CORS origins are set in `Backend/src/index.js` (currently `https://codeclan.onrender.com` and `http://localhost:5173`). Add your own domain there.
- In production set `NODE_ENV=production`. Cookies then use `Secure` and `SameSite=None`, which requires HTTPS.
- The deployed backend URL is hard-coded in `frontend/src/utils/axiosClient.js` and `frontend/src/socket.js`.

## Contributing

1. Fork the repo and create a branch
2. Make your change and run `npm run lint` in `frontend/`
3. Open a pull request describing what changed and why

## License

No license has been added yet. Add a `LICENSE` file before accepting outside contributions.
