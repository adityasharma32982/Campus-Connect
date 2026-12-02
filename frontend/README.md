# CampusConnect frontend

React + Vite frontend for the CampusConnect FastAPI backend.

## Run locally

1. Start the backend from the repository's `backend` folder using its existing Python setup. The API should be available at `http://localhost:8000`.
2. In this folder, install the Node dependencies with `npm install`.
3. Copy `.env.example` to `.env` if the API uses a different URL or student ID, then run `npm run dev`.

The app uses `GET /api/events`, `GET /api/events/{event_id}`, `POST /api/registrations`, and `GET /api/me/registrations`. It sends the configured student ID in the `x-user-id` header. Set `VITE_API_URL` and `VITE_USER_ID` in a local `.env` file to change those values.
