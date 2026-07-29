import { useState } from "react";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";
import { createTask } from "../../services/TaskService";

function Form() {
  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");
  const [isUrgent, setIsUrgent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await createTask(title, deadline, isUrgent);
      toast.success("Task saved successfully");
      navigate("/");
    } catch (err) {
      toast.error("Could not save task");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Title
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Finish assignment"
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

      <button type="submit" disabled={submitting}>
        {submitting ? "Saving..." : "Save Task"}
      </button>
    </form>
  );
}

export default Form;
