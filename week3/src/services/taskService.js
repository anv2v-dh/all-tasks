import localforage from "localforage";

const STORAGE_KEY = "tasks";

// gets tasks from storage, defaults to an empty array if nothing saved yet
export async function getTasks() {
  const tasks = await localforage.getItem(STORAGE_KEY);
  return tasks ?? [];
}

export async function saveTasks(tasks) {
  await localforage.setItem(STORAGE_KEY, tasks);
}

export async function addTask(task) {
  const tasks = await getTasks();
  const updated = [...tasks, task];
  await saveTasks(updated);
  return updated;
}

export async function deleteTask(taskId) {
  const tasks = await getTasks();
  const updated = tasks.filter((t) => t.id !== taskId);
  await saveTasks(updated);
  return updated;
}
