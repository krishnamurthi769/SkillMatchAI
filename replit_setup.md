# Replit Setup Guide

This guide will help you set up the Skills-to-Job Pathfinder Agent on Replit.

## Setting up the Backend (FastAPI)

1. Create a new Python repl on Replit
2. Copy the contents of the `backend` folder to your repl:
   - `main.py`
   - `database.py`
   - `requirements.txt`
3. Install the required packages:
   ```
   pip install -r requirements.txt
   ```
4. Run the backend:
   ```
   uvicorn main:app --host 0.0.0.0 --port 8000
   ```

## Setting up the Frontend (React)

1. Create a new HTML, CSS, JS repl on Replit
2. Copy the contents of the `frontend` folder to your repl:
   - `package.json`
   - `public/index.html`
   - `src/App.js`
   - `src/index.js`
   - `src/index.css`
   - `src/App.css`
   - `tailwind.config.js`
   - `postcss.config.js`
3. Install the required packages:
   ```
   npm install
   ```
4. Start the development server:
   ```
   npm start
   ```

## Configuring Replit

### For Backend

In your Replit project, create a `.replit` file with:
```
run = "uvicorn main:app --host 0.0.0.0 --port 8000"
```

### For Frontend

In your Replit project, create a `.replit` file with:
```
run = "npm start"
```

## Running Both Services

To run both services simultaneously on Replit:

1. Use Replit's "Multiple Processes" feature
2. Configure one process for the backend (port 8000)
3. Configure one process for the frontend (port 3000)

## Environment Variables

If you want to use actual OpenAI API in the future, set up your environment variables in Replit:
- `OPENAI_API_KEY=your_actual_api_key_here`

## Notes

- The current implementation uses mock data instead of calling the OpenAI API
- The database is stored in a SQLite file (`pathfinder.db`)
- CORS is enabled for all origins to allow frontend-backend communication