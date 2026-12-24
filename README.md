<<<<<<< HEAD
# Campus Event Registration System

Full Stack Development MT2 Practical Examination project.

## Technology
- React.js + Vite
- Node.js + Express.js
- MongoDB + Mongoose
- Fetch API

## Project structure
- `frontend/` React application
- `backend/` Express API and MongoDB models
- `README.md` project instructions

## 1. Requirements
Install Node.js LTS, Git, and MongoDB (local server) or create a MongoDB Atlas database.

## 2. Backend setup
Open a terminal in the project root:

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and set your MongoDB connection string:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/CampusEventDB
```

Start the backend:

```bash
npm run dev
```

The API runs at `http://localhost:5000`.

## 3. Frontend setup
Open a second terminal in the project root:

```bash
cd frontend
npm install
```

Copy `frontend/.env.example` to `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000
```

Start React:

```bash
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## 4. API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/events` | Add event |
| GET | `/api/events` | List/search events |
| DELETE | `/api/events/:id` | Delete event |
| POST | `/api/registrations` | Register student |
| GET | `/api/registrations` | List registrations |

## 5. GitHub submission

Run these commands from the project root:

```bash
git init
git add .
git commit -m "Initial commit - Campus Event Registration System"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/fsd3-mt2.git
git push -u origin main
```

Do not commit `.env`, `node_modules`, or database credentials.

## 6. Deployment
Create a MongoDB Atlas database and copy its connection string. Deploy `backend` as a Render Web Service using:
- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `npm start`
- Environment variables: `MONGO_URI` and `PORT` (Render supplies PORT automatically)

Deploy `frontend` as a Render Static Site using:
- Root Directory: `frontend`
- Build Command: `npm install && npm run build`
- Publish Directory: `dist`
- Environment variable: `VITE_API_URL` = deployed backend URL (for example `https://your-api.onrender.com`)

After changing the frontend environment variable, redeploy the frontend.

## Student details
Name: Divyansh Kumar 
Roll Number: 2500320100476
=======
##DEPLOYED LINK
- BACKEND: `https://fsd3-mt2-backend-7fv6.onrender.com/`
- FRONTEND: `https://fsd3-mt2-ur5a.onrender.com/`
