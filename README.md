# Experiment 7 — API Integration & Backend Communication
**Full Stack - II (23CSH-382) | AIT-CSE CORE AIML | Chandigarh University**

## Project Structure

```
experiment7/
├── backend/                  # Node.js + Express REST API
│   ├── src/
│   │   ├── server.js         # Express app entry point
│   │   ├── db.js             # In-memory database + seed data
│   │   ├── middleware/
│   │   │   └── auth.js       # JWT verification middleware
│   │   └── routes/
│   │       ├── auth.js       # POST /register, POST /login, GET /me
│   │       ├── posts.js      # Full CRUD for posts
│   │       └── users.js      # Protected users endpoint
│   ├── .env                  # Environment variables
│   └── package.json
│
└── frontend/                 # Vite + React
    ├── src/
    │   ├── services/
    │   │   └── api.js        # Axios instance + all service calls
    │   ├── hooks/
    │   │   ├── useFetch.js   # Custom useFetch + useMutation hooks
    │   │   └── useAuth.jsx   # Auth context + hook
    │   ├── components/
    │   │   ├── AuthForm.jsx       # Login / Register form
    │   │   ├── PostsList.jsx      # Posts CRUD with search + debounce
    │   │   ├── UsersPanel.jsx     # Protected users list
    │   │   ├── Navbar.jsx         # Navigation + health monitor
    │   │   ├── HealthMonitor.jsx  # API status badge
    │   │   └── ErrorBoundary.jsx  # React error boundary
    │   ├── styles/index.css       # Full app styles
    │   ├── App.jsx
    │   └── main.jsx
    ├── .env
    ├── vite.config.js
    └── package.json
```

## Concepts Demonstrated

| Concept | Where |
|---|---|
| REST API + HTTP Methods | `backend/src/routes/` |
| Fetch / Axios | `frontend/src/services/api.js` |
| Custom `useFetch` hook | `frontend/src/hooks/useFetch.js` |
| Error handling (3 types) | `useFetch.js`, `PostsList.jsx` |
| Loading states + skeletons | `PostsList.jsx`, `UsersPanel.jsx` |
| Error Boundary | `ErrorBoundary.jsx` |
| JWT Authentication | `backend/src/routes/auth.js` + `middleware/auth.js` |
| Axios interceptors | `frontend/src/services/api.js` |
| CRUD operations | `PostsList.jsx` + `backend/src/routes/posts.js` |
| Debounced search | `PostsList.jsx` |
| Request cancellation | `useFetch.js` (CancelToken) |
| Parallel requests | `Promise.all` pattern (see `useFetch.js`) |
| Environment variables | `.env` + `import.meta.env.VITE_*` |
| Form validation | `react-hook-form` in `AuthForm.jsx`, `PostModal` |
| Protected routes | `/api/users` requires JWT |
| Unit/Integration Testing | `backend/src/tests/` (Jest + Supertest) |
| Component Testing | `frontend/src/tests/` (Vitest + RTL) |
| E2E Testing | `cypress/e2e/` (Cypress) |
| CI/CD Pipeline | `.github/workflows/test.yml` (GitHub Actions) |

## Setup & Run

### 1. Backend

```bash
cd backend
npm install
npm run dev        # starts on http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev        # starts on http://localhost:5173
```

### 3. Testing

The application features full-stack testing capabilities:

```bash
# Backend unit & integration tests
cd backend
npm run test
npm run test:coverage

# Frontend component tests
cd frontend
npm run test
npm run test:coverage

# Run End-to-End browser tests
npm install # To set up top-level concurrency
npm start # In terminal 1
npm run e2e # In terminal 2
```

### 4. Demo Login Credentials

```
Email:    alice@example.com
Password: password123
```

## API Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | No | Register new user |
| POST | `/api/auth/login` | No | Login, returns JWT |
| GET | `/api/auth/me` | Yes | Get current user |
| GET | `/api/posts` | No | List posts (search, paginate) |
| GET | `/api/posts/:id` | No | Single post |
| POST | `/api/posts` | Yes | Create post |
| PUT | `/api/posts/:id` | Yes | Update post (owner only) |
| DELETE | `/api/posts/:id` | Yes | Delete post (owner only) |
| GET | `/api/users` | Yes | List all users |
| GET | `/api/health` | No | Server health check |

## Notes

- The backend uses **in-memory storage** (no database needed) — data resets on server restart
- JWT tokens expire in 24 hours
- The Vite dev server proxies `/api` to `localhost:5000` via `vite.config.js`
- To use a real database, replace `db.js` with MongoDB (Mongoose) or MySQL (Sequelize)
