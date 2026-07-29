// this is basically our "database" for now lol
// just an array sitting in memory, so if the server restarts everything resets back to this

export const todos = [
  { id: 1, title: "Buy groceries", deadline: "2026-07-12", isUrgent: false },
  { id: 2, title: "Finish project report", deadline: "2026-07-11", isUrgent: true },
];

// keeping track of the next id manually since we dont have a real db to auto generate one
export let nextId = 3;

export function incrementNextId() {
  nextId++;
}
