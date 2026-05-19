# Conversational Web Intelligence Engine for Real-Time Information Discovery

**Final Year Project** — BS Information Technology
**Student:** Muhammad Bilal Javed (Reg. 2022-ag-6621)
**Supervisor:** Ms. Ayesha Akram
**Institution:** University of Agriculture Faisalabad — Sub-Campus Toba Tek Singh

A modern, full-stack AI chatbot web application that lets users hold real-time conversations on any topic. Powered by Google's Gemini AI, secured with JWT + signed HTTP-only cookies, and backed by MongoDB for persistent 7-day sessions and full chat history.

---

## Tech Stack

| Layer    | Technology                                                            |
| -------- | --------------------------------------------------------------------- |
| Frontend | React 18, TypeScript, Vite, Material UI v6, Axios, React Router v6    |
| Backend  | Node.js, Express.js, TypeScript, Mongoose                             |
| Database | MongoDB (Atlas or local)                                              |
| Auth     | JWT (`jsonwebtoken`) + Signed HTTP-only Cookies (`cookie-parser`)     |
| AI       | Google Gemini API (`@google/generative-ai`) — free tier               |

---

## Folder Structure

```
fyp/
├── backend/                # Express + TypeScript API
│   ├── src/
│   │   ├── config/         # MongoDB connection
│   │   ├── models/         # Mongoose schemas (User + Chats)
│   │   ├── controllers/    # Route handlers (user, chat)
│   │   ├── routes/         # Express routers
│   │   ├── middlewares/    # express-validator schemas
│   │   ├── utils/          # JWT manager, Gemini AI client
│   │   ├── app.ts          # Express app setup
│   │   └── index.ts        # Server entry
│   ├── .env.example
│   └── package.json
│
├── frontend/               # React + Vite SPA
│   ├── src/
│   │   ├── components/     # shared, chat, typer, footer
│   │   ├── pages/          # Home, Login, Signup, Chat, NotFound
│   │   ├── context/        # AuthContext
│   │   ├── helpers/        # api-communicator (axios)
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── .env.example
│   └── package.json
│
├── docs/                   # Project documentation (FYP docx)
└── README.md
```

---

## Prerequisites

1. **Node.js** v18 or newer — <https://nodejs.org>
2. **MongoDB** — either:
   - Free Atlas cluster: <https://www.mongodb.com/cloud/atlas>, or
   - Local install: <https://www.mongodb.com/try/download/community>
3. **Google Gemini API key** (free) — <https://aistudio.google.com/app/apikey>

---

## Setup Instructions

### 1. Clone / unzip the project, then open a terminal in the project root.

### 2. Backend setup

```powershell
cd backend
copy .env.example .env
# Open .env and fill in:
#   MONGODB_URL       -> your MongoDB connection string
#   JWT_SECRET        -> any long random string
#   COOKIE_SECRET     -> any long random string
#   GEMINI_API_KEY    -> your key from Google AI Studio
npm install
npm run dev
```

Backend will start on **http://localhost:5000**.

### 3. Frontend setup (open a second terminal)

```powershell
cd frontend
copy .env.example .env       # already created, points to localhost:5000
npm install
npm run dev
```

Frontend will start on **http://localhost:5173**.

Open <http://localhost:5173> in your browser — sign up, log in, and start chatting.

---

## API Endpoints

Base URL: `http://localhost:5000/api/v1`

### User routes (`/user`)

| Method | Endpoint       | Auth | Description                                         |
| ------ | -------------- | ---- | --------------------------------------------------- |
| POST   | `/signup`      | No   | Register a new user; sets auth cookie               |
| POST   | `/login`       | No   | Log in; sets auth cookie (valid 7 days)             |
| GET    | `/auth-status` | Yes  | Verify token & return current user                  |
| GET    | `/logout`      | Yes  | Clear auth cookie                                   |

### Chat routes (`/chat`) — all require auth

| Method | Endpoint     | Description                                                   |
| ------ | ------------ | ------------------------------------------------------------- |
| POST   | `/new`       | Send a message — Gemini responds, both saved in DB            |
| GET    | `/all-chats` | Fetch the logged-in user's complete chat history              |
| DELETE | `/delete`    | Clear the logged-in user's chat history                       |

---

## Key Features (matches FYP document)

- **Real-time query processing** — instant AI responses via Gemini
- **Secure authentication** — JWT + signed HTTP-only cookies
- **7-day persistent sessions** — auto-login when returning users come back
- **Chat history** — all conversations stored in MongoDB per user
- **Responsive design** — Material UI works on desktop, tablet, mobile
- **External API integration** — Axios + Gemini (replaces OpenAI as the free alternative; document text remains valid in concept)

---

## Notes on AI Provider

The FYP document describes integration with **OpenAI's API**. For development and demonstration without per-request cost, this build uses **Google Gemini** through the same modular `utils/ai-config.ts`. Switching back to OpenAI requires only replacing the contents of that file and the chat-completion call inside `chat-controllers.ts`. The architecture, routes, schema, and frontend remain identical.

---

## Common Commands

| Action                   | Command                       | Folder      |
| ------------------------ | ----------------------------- | ----------- |
| Run backend (dev/hot)    | `npm run dev`                 | `backend/`  |
| Build backend            | `npm run build`               | `backend/`  |
| Start production backend | `npm start`                   | `backend/`  |
| Run frontend (dev/hot)   | `npm run dev`                 | `frontend/` |
| Build frontend           | `npm run build`               | `frontend/` |
| Preview built frontend   | `npm run preview`             | `frontend/` |

---

## License

Educational use — University of Agriculture Faisalabad Sub-Campus Toba Tek Singh.
