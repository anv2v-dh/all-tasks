# To-Do App API

Express + Sequelize REST API for managing to-do items. This used to just be
an in-memory array (task 3 and earlier) but now it's backed by a real
sqlite db through Sequelize.

## Project Structure

- `src/config` – env config + the sequelize/db connection
- `src/models` – the Todo sequelize model
- `src/services` – business logic & validation
- `src/controllers` – request/response handling
- `src/middleware` – error handling (404, generic errors)
- `src/routes` – route definitions
- `src/app.js` – express app setup (this is where cors gets configured)
- `src/server.js` – app entry point
- `scripts/syncDb.js` – creates/resets the sqlite tables

## Setup

```bash
npm install
npm run db:sync   # creates the sqlite file + tables, only need to run again if models change
npm run dev
```

The server runs on the port defined in `.env` (default `3000`).

## Endpoints

| Method | Route           | Description        |
| ------ | --------------- | ------------------- |
| GET    | `/api/todo`     | List all todos      |
| GET    | `/api/todo/:id` | Get a single todo   |
| POST   | `/api/todo`     | Create a todo       |
| PUT    | `/api/todo/:id` | Update a todo       |
| DELETE | `/api/todo/:id` | Delete a todo       |

Client needs to be running on `http://localhost:5173` (the vite default) or
cors will block it, see `src/app.js`.
