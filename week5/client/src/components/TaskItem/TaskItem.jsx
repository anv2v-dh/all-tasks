import { Link } from "react-router";
import toast from "react-hot-toast";
import { deleteTask } from "../../services/TaskService";

function TaskItem({ task, onDeleted }) {
  const handleDelete = async () => {
    // not doing a fancy confirm modal, just the basic browser one for now
    const sure = window.confirm(`Delete "${task.title}"?`);
    if (!sure) return;

    try {
      await deleteTask(task.id);
      toast.success("Task deleted");
      onDeleted(task.id);
    } catch (err) {
      toast.error("Could not delete task");
    }
  };

  return (
    <li className={`task-item${task.isUrgent ? " urgent" : ""}`}>
      <div className="task-info">
        <Link to={`/tasks/${task.id}`}>{task.title}</Link>
        <span className="deadline">Due {task.deadline}</span>
      </div>
      <button onClick={handleDelete}>Delete</button>
    </li>
  );
}

export default TaskItem;
