# AutiCare India

**AutiCare India** is an AI-powered child autism assessment and home therapy application. It provides parents and caregivers with a clinical autism assessment and generates customized weekly therapy plans based on Google's Gemini AI.

## Features
- **Clinical Assessment**: Evaluates the child's functioning across key developmental domains (Social Communication, Repetitive Behavior, Sensory Processing, Motor Skills, Emotional Regulation, Sleep, Daily Living).
- **AI-Powered Therapy Plans**: Utilizes the Google Gemini API to analyze domain scores and provide a comprehensive, parent-friendly weekly home therapy schedule.
- **Supabase Integration**: Ready for Supabase backend configuration to securely manage user profiles and data.
- **Robust Fallbacks**: Built-in programmatic fallback analysis ensures a working experience even if the AI service is unreachable.

## Technologies Used
- **Backend**: Node.js, Express.js
- **AI Integration**: Google Gemini 2.0 Flash API
- **Database/Auth**: Supabase
- **Frontend**: Served statically through Express

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- API Keys for Google Gemini and Supabase

### Installation

1. **Navigate to the app directory**:
   Keep your current terminal in the `app` folder:
   ```bash
   cd app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the `app/` directory and supply the required keys:
   ```env
   PORT=3000
   GOOGLE_API_KEY=your_google_gemini_api_key
   SUPABASE_URL=your_supabase_project_url
   SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Run the Application**:
   Start the application by running:
   ```bash
   npm start
   ```
   Or, for development:
   ```bash
   npm run dev
   ```
   
   The server will start, and the application will be accessible at: `http://localhost:3000`

## Structure
- `app/server.js`: The main Express application handling routes, serving static files, and securely proxying the Gemini AI assessment calls.
- `app/package.json`: Project metadata and dependencies.
- `app/index.html` & `app/styles.css`: The frontend UI and layout (served by the Express backend).
