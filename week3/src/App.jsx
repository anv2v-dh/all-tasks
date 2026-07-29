import { useState, useEffect } from "react";
import PageTitle from "./components/PageTitle/PageTitle";
import TaskContainer from "./components/TaskContainer/TaskContainer";
import { getTasks, addTask, deleteTask } from "./services/taskService";

function App() {
  const containerTitle = "Tasks Due Today";
  const [tasks, setTasks] = useState([]);

  // load whatever was saved last time, once, when the app first mounts
  useEffect(() => {
    async function loadTasks() {
      const storedTasks = await getTasks();
      setTasks(storedTasks);
    }

    loadTasks();
  }, []);

  async function handleAddTask(newTask) {
    const updatedTasks = await addTask(newTask);
    setTasks(updatedTasks);
  }

  async function handleDeleteTask(taskId) {
    const updatedTasks = await deleteTask(taskId);
    setTasks(updatedTasks);
  }

  return (
    <>
      <PageTitle />
      <TaskContainer
        containerTitle={containerTitle}
        tasks={tasks}
        onAddTask={handleAddTask}
        onDeleteTask={handleDeleteTask}
      />
    </>
  );
}

export default App;
