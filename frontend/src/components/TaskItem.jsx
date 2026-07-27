import { useState } from "react";

export default function TaskItem({ task, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    title: task.title,
    description: task.description,
    status: task.status,
    priority: task.priority,
  });
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [rowError, setRowError] = useState("");

  const handleChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    if (editForm.title.trim().length < 3) {
      setRowError("Title must be at least 3 characters");
      return;
    }
    setSaving(true);
    setRowError("");
    try {
      await onUpdate(task._id, editForm);
      setIsEditing(false);
    } catch (err) {
      setRowError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setEditForm({
      title: task.title,
      description: task.description,
      status: task.status,
      priority: task.priority,
    });
    setRowError("");
    setIsEditing(false);
  };

  const handleDelete = async () => {
    setDeleting(true);
    setRowError("");
    try {
      await onDelete(task._id);
    } catch (err) {
      setRowError(err.message);
      setDeleting(false);
      setConfirmingDelete(false);
    }
  };

  if (isEditing) {
    return (
      <li className="task-item editing">
        <input name="title" value={editForm.title} onChange={handleChange} disabled={saving} />
        <textarea name="description" value={editForm.description} onChange={handleChange} disabled={saving} rows={2} />
        <div className="field-row">
          <select name="status" value={editForm.status} onChange={handleChange} disabled={saving}>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
          <select name="priority" value={editForm.priority} onChange={handleChange} disabled={saving}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        {rowError && <p className="error-text">{rowError}</p>}
        <div className="actions">
          <button className="btn btn-primary btn-sm" onClick={handleSave} disabled={saving}>
            {saving ? "Saving..." : "Save"}
          </button>
          <button className="btn btn-ghost btn-sm" onClick={handleCancel} disabled={saving}>
            Cancel
          </button>
        </div>
      </li>
    );
  }

  return (
    <li className={`task-item status-${task.status}`}>
      <div className="task-main">
        <div className="task-title-row">
          <h3>{task.title}</h3>
          <span className={`badge priority-${task.priority}`}>{task.priority}</span>
        </div>
        {task.description && <p className="task-desc">{task.description}</p>}
        <span className={`status-pill status-${task.status}`}>{task.status.replace("-", " ")}</span>
      </div>

      {rowError && <p className="error-text">{rowError}</p>}

      <div className="actions">
        {!confirmingDelete ? (
          <>
            <button className="btn btn-ghost btn-sm" onClick={() => setIsEditing(true)}>
              Edit
            </button>
            <button className="btn btn-danger btn-sm" onClick={() => setConfirmingDelete(true)}>
              Delete
            </button>
          </>
        ) : (
          <>
            <span className="confirm-text">Delete this task?</span>
            <button className="btn btn-danger btn-sm" onClick={handleDelete} disabled={deleting}>
              {deleting ? "Deleting..." : "Yes, delete"}
            </button>
            <button className="btn btn-ghost btn-sm" onClick={() => setConfirmingDelete(false)} disabled={deleting}>
              Cancel
            </button>
          </>
        )}
      </div>
    </li>
  );
}
