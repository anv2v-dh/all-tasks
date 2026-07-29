import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { getTasks } from "../../services/TaskService";
import TaskItem from "../TaskItem/TaskItem";

function TaskContainer({ containerTitle }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTasks = async () => {
      setLoading(true);
      try {
        const data = await getTasks();
        setTasks(data);
      } catch (err) {
        toast.error("Could not load tasks");
      } finally {
        setLoading(false);
      }
    };

    loadTasks();
  }, []);

  // just remove it from state instead of re-fetching the whole list again,
  // feels wasteful to hit the server a second time for one delete
  const handleDeleted = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  if (loading) {
    return <p>Loading tasks...</p>;
  }

  return (
    <div>
      <h2>{containerTitle}</h2>
      {tasks.length === 0 ? (
        <p>No tasks yet, go add one!</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <TaskItem key={task.id} task={task} onDeleted={handleDeleted} />
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskContainer;
