# AskFlow AI

A full-stack AI application using React, Tailwind CSS, Express, Supabase, and Gemini API.

## Features
- User Authentication (Signup, Login, Logout)
- Protected Routes
- Dashboard with total conversations stats
- Full-page AI Chatbot with history
- Supabase Row Level Security (RLS) for data privacy

## Setup Instructions

### 1. Supabase Setup
1. Create a new project in [Supabase](https://supabase.com).
2. Go to the SQL Editor and run the migration script located at `supabase/migrations/00_init.sql`.
3. Get your **Project URL**, **anon key**, and **service_role key** from the Project Settings -> API.

### 2. Gemini API Setup
1. Get a Gemini API key from [Google AI Studio](https://aistudio.google.com).

### 3. Backend Setup
1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and fill in the values:
   ```env
   PORT=3001
   SUPABASE_URL=your-supabase-url
   SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
   GEMINI_API_KEY=your-gemini-api-key
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   # Or using ts-node-dev directly: npx ts-node-dev src/server.ts
   ```
   *Note: Add `"dev": "ts-node-dev src/server.ts"` to your `package.json` scripts if not already there.*

### 4. Frontend Setup
1. Open a new terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and fill in the values:
   ```env
   VITE_SUPABASE_URL=your-supabase-url
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   VITE_BACKEND_URL=http://localhost:3001
   ```
4. Start the frontend development server:
   ```bash
   npm run dev
   ```

### 5. Usage
1. Open `http://localhost:5173` (or whichever port Vite started on).
2. Sign up for a new account.
3. You will be redirected to the Dashboard.
4. Click "Start New Chat" or navigate to the AI Chatbot page from the sidebar to chat with Gemini!

## Tech Stack
- **Frontend**: React (Vite), TypeScript, Tailwind CSS, React Router DOM, Lucide Icons.
- **Backend**: Node.js, Express, TypeScript, Zod, @google/genai.
- **Database / Auth**: Supabase (PostgreSQL).
