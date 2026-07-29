import "./TaskItem.css";

function TaskItem({ task, onDeleteTask }) {
  return (
    <li className={task.isUrgent ? "task-item urgent-task" : "task-item"}>
      <span>{task.time}</span>-<span>{task.text}</span>
      <button onClick={() => onDeleteTask(task.id)}>Delete</button>
    </li>
  );
}

export default TaskItem;
