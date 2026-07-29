import { useState } from "react";

function AddTaskForm({ onAddTask }) {
  const [time, setTime] = useState("");
  const [text, setText] = useState("");
  const [isUrgent, setIsUrgent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    if (text.trim() === "") {
      return; // dont add empty tasks
    }

    const newTask = {
      id: Date.now(), // good enough for now, not using a real backend
      time,
      text,
      isUrgent,
    };

    onAddTask(newTask);

    // reset the form after submitting
    setTime("");
    setText("");
    setIsUrgent(false);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="e.g. 9:00 AM"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />
      <input
        type="text"
        placeholder="Task description"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <label>
        <input
          type="checkbox"
          checked={isUrgent}
          onChange={(e) => setIsUrgent(e.target.checked)}
        />
        Urgent
      </label>
      <button type="submit">Add Task</button>
    </form>
  );
}

export default AddTaskForm;
