import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import toast from "react-hot-toast";
import { getTaskById, updateTask, deleteTask } from "../../services/TaskService";

function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  // form fields for edit mode, separate from `task` so we're not
  // mutating state directly while typing
  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");
  const [isUrgent, setIsUrgent] = useState(false);

  useEffect(() => {
    const loadTask = async () => {
      setLoading(true);
      try {
        const foundTask = await getTaskById(id);
        setTask(foundTask);
        setTitle(foundTask.title);
        setDeadline(foundTask.deadline);
        setIsUrgent(foundTask.isUrgent);
      } catch (err) {
        toast.error("Could not load task details");
      } finally {
        setLoading(false);
      }
    };

    loadTask();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const updated = await updateTask(id, { title, deadline, isUrgent });
      setTask(updated);
      setEditing(false);
      toast.success("Task updated");
    } catch (err) {
      toast.error("Could not update task");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    const sure = window.confirm("Delete this task?");
    if (!sure) return;

    try {
      await deleteTask(id);
      toast.success("Task deleted");
      navigate("/");
    } catch (err) {
      toast.error("Could not delete task");
    }
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (!task) {
    return <h2>Task not found</h2>;
  }

  if (editing) {
    return (
      <form onSubmit={handleUpdate}>
        <label>
          Title
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </label>

        <label>
          Deadline
          <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            required
          />
        </label>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={isUrgent}
            onChange={(e) => setIsUrgent(e.target.checked)}
          />
          Mark as urgent
        </label>

        <button type="submit" disabled={saving}>
          {saving ? "Saving..." : "Save changes"}
        </button>
        <button type="button" onClick={() => setEditing(false)}>
          Cancel
        </button>
      </form>
    );
  }

  return (
    <div className="task-detail">
      <h2>{task.title}</h2>
      <p>Deadline: {task.deadline}</p>
      <span className={`tag ${task.isUrgent ? "urgent" : "normal"}`}>
        {task.isUrgent ? "Urgent" : "Not Urgent"}
      </span>

      <div style={{ marginTop: "16px", display: "flex", gap: "8px" }}>
        <button className="primary-btn" onClick={() => setEditing(true)}>
          Edit
        </button>
        <button onClick={handleDelete}>Delete</button>
      </div>
    </div>
  );
}

export default TaskDetail;
