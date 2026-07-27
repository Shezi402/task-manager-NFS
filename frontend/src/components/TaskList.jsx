import TaskItem from "./TaskItem.jsx";

export default function TaskList({ tasks, loading, error, onUpdate, onDelete, onRetry }) {
  if (loading) {
    return (
      <div className="state-box">
        <div className="spinner" />
        <p>Loading tasks...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="state-box error">
        <p>{error}</p>
        <button className="btn btn-primary btn-sm" onClick={onRetry}>
          Retry
        </button>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="state-box">
        <p>No tasks yet. Add your first one above.</p>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task._id} task={task} onUpdate={onUpdate} onDelete={onDelete} />
      ))}
    </ul>
  );
}
