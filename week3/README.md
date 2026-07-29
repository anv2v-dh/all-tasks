# Todo App — Week 3 (React)

A React + Vite version of the todo app, following Tutorial Week 3: npm, React
fundamentals, JSX, components, props, state, side effects, and persisting
data with localForage via a service layer.

## Project Structure

- `src/components/PageTitle` — page heading
- `src/components/TaskContainer` — holds the urgent filter, the add-task
  form, and renders the task list
- `src/components/TaskItem` — a single task row
- `src/components/AddTaskForm` — controlled form for adding a new task
- `src/services/taskService.js` — service layer; all localForage
  read/write logic lives here, components never talk to storage directly
- `src/App.jsx` — root component; loads tasks once with `useEffect`,
  passes state + handlers down as props

## Setup

```bash
npm install
npm run dev
```

## What's implemented

- Add a task (time, description, urgent checkbox)
- Delete a task
- Filter to show only urgent tasks
- Tasks persist across page refreshes using `localforage`, through a
  dedicated service layer (`taskService.js`) instead of components
  talking to storage directly
