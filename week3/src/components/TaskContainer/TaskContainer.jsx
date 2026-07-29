import { useState } from "react";
import TaskItem from "../TaskItem/TaskItem";
import AddTaskForm from "../AddTaskForm/AddTaskForm";
import "./TaskContainer.css";

function TaskContainer({ containerTitle, tasks, onAddTask, onDeleteTask }) {
  const [filterUrgent, setFilterUrgent] = useState(false);

  const toggleUrgentFilter = () => {
    setFilterUrgent((prev) => !prev);
  };

  let filteredTasks = tasks;
  if (filterUrgent) {
    filteredTasks = tasks.filter((x) => x.isUrgent);
  }

  return (
    <>
      <h2>{containerTitle}</h2>

      <AddTaskForm onAddTask={onAddTask} />

      <div>
        <input
          type="checkbox"
          checked={filterUrgent}
          id="urgent-filter"
          onChange={toggleUrgentFilter}
        />
        <label htmlFor="urgent-filter">Filter Urgent</label>
      </div>

      {tasks.length === 0 ? (
        <h2>No Pending Tasks</h2>
      ) : (
        <ul>
          {filteredTasks.map((task) => (
            <TaskItem key={task.id} task={task} onDeleteTask={onDeleteTask} />
          ))}
        </ul>
      )}
    </>
  );
}

export default TaskContainer;
