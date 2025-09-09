# Skills-to-Job Pathfinder Agent

A prototype application that helps learners analyze their skills against job requirements and provides personalized recommendations.

## Project Structure

```
.
├── backend/
│   ├── main.py          # FastAPI backend application
│   ├── requirements.txt # Python dependencies
│   ├── start.sh         # Startup script for Unix/Linux/Mac
│   └── start.bat        # Startup script for Windows
└── frontend/
    ├── package.json     # Node.js dependencies
    ├── public/
    │   └── index.html   # Main HTML file
    └── src/
        ├── App.js       # Main React component
        ├── index.js     # Entry point
        └── index.css    # Global styles
```

## Getting Started

### Backend (FastAPI)

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Start the backend server:
   ```bash
   # On Unix/Linux/Mac:
   ./start.sh
   
   # On Windows:
   start.bat
   ```
   
   Or manually:
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

5. The backend will be available at `http://localhost:8000`

### Frontend (React)

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. The frontend will be available at `http://localhost:3000`

## Usage

1. Make sure both the backend and frontend servers are running
2. Open your browser and go to `http://localhost:3000`
3. Fill in your skills, projects, transcript, and a job description
4. Click "Analyze My Skills" to get personalized recommendations

## API Endpoints

- `GET /` - Health check endpoint
- `POST /analyze` - Analyze skills against job description
- `GET /recent-analyses` - Get recent analyses (limited to 10 by default)

## Mock Data

For demo purposes, the backend returns mock data instead of calling the OpenAI API:

```json
{
  "skill_gaps": ["React.js", "API Integration", "Database Design"],
  "micro_projects": [
    "Build a Weather Dashboard using React + OpenWeather API",
    "Create a Task Manager App with FastAPI backend"
  ],
  "resume_bullets": [
    "Developed a React-based dashboard to visualize API data with real-time updates.",
    "Built and deployed a FastAPI backend for project tracking with user authentication."
  ]
}
```

## Database

The application uses SQLite to log all analysis requests and responses. The database file is `pathfinder.db` and contains a single table `analyses` with the following schema:

```sql
CREATE TABLE analyses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    input_data TEXT,
    output_data TEXT
);
```

## Technologies Used

- **Frontend**: React, Tailwind CSS, Axios
- **Backend**: FastAPI, Python
- **API Communication**: RESTful API with CORS support