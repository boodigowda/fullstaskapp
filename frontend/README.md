# Daymark React frontend

This React app uses the FastAPI service in `../`.

## Start the API

From `fastapi/TodoApp`, activate your Python environment and run:

```bash
uvicorn main:app --reload
```

The API should be available at `http://localhost:8000`.

## Start the React app

From `fastapi/TodoApp/frontend`, install dependencies and start Vite:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). The UI supports registration, sign-in, listing and filtering the signed-in user's todos, viewing a todo by selecting it, creating, editing, completing, and deleting todos. Set `VITE_API_URL` in a local `.env` file if the API uses a different URL.
