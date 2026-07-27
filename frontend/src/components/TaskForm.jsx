import { useState } from "react";

const initialState = { title: "", description: "", status: "pending", priority: "medium" };

export default function TaskForm({ onCreate, creating }) {
  const [form, setForm] = useState(initialState);
  const [formError, setFormError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    if (form.title.trim().length < 3) {
      setFormError("Title must be at least 3 characters");
      return;
    }

    try {
      await onCreate(form);
      setForm(initialState);
    } catch (err) {
      setFormError(err.message);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>Add a Task</h2>

      <div className="field">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          placeholder="e.g. Finish CRUD assignment"
          value={form.title}
          onChange={handleChange}
          disabled={creating}
        />
      </div>

      <div className="field">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          placeholder="Optional details..."
          value={form.description}
          onChange={handleChange}
          disabled={creating}
          rows={3}
        />
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" value={form.status} onChange={handleChange} disabled={creating}>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="priority">Priority</label>
          <select id="priority" name="priority" value={form.priority} onChange={handleChange} disabled={creating}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      {formError && <p className="error-text">{formError}</p>}

      <button type="submit" className="btn btn-primary" disabled={creating}>
        {creating ? "Adding..." : "Add Task"}
      </button>
    </form>
  );
}
