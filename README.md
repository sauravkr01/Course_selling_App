# Course Selling App

A full-stack course selling application with Admin and User roles. Admins can create courses; users can browse and purchase them.

## Tech Stack

- **Frontend:** React, Vite, React Router, Tailwind CSS, Axios
- **Backend:** Node.js, Express, MongoDB (Mongoose)

## Project Structure

```
Course_selling_App/
├── frontend/          # React + Vite app
├── backend/           # Express API
├── .env.example       # Environment template
└── README.md
```

## Setup

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

### Backend

1. Navigate to backend: `cd backend`
2. Install dependencies: `npm install`
3. Create `.env` from example:
   ```
   cp ../.env.example .env
   ```
4. Edit `.env` and set `MONGODB_URI` (use your MongoDB connection string)
5. Start server: `npm run dev` (or `npm start` for production)

### Frontend

1. Navigate to frontend: `cd frontend`
2. Install dependencies: `npm install`
3. Create `.env` for production (optional):
   ```
   VITE_API_URL=http://your-api-url
   ```
4. Start dev server: `npm run dev`
5. Open http://localhost:5173

### Build for Production

```bash
# Frontend
cd frontend && npm run build

# Backend
cd backend && npm start
```

Serve the `frontend/dist` folder with any static host (Vercel, Netlify, etc.) and deploy backend to Railway, Render, or similar.

## API Endpoints

### Admin
- `POST /admin/signup` - Create admin
- `GET /admin/courses` - List courses (auth required)
- `POST /admin/courses` - Create course (auth required)

### User
- `POST /users/signup` - Create user
- `GET /users/courses` - List all courses
- `POST /users/courses/:courseId` - Purchase course (auth required)
- `GET /users/purchasedCourses` - List purchased courses (auth required)

Auth is passed via headers: `username` and `password`.

## Deployment

1. Set `MONGODB_URI` and `PORT` on backend host
2. Set `VITE_API_URL` to your backend URL when building frontend
3. Build frontend: `npm run build`
4. Deploy backend and serve frontend `dist` folder

## License

ISC
