import { useState, useEffect, useCallback } from "react";
import { taskApi } from "./api/taskApi.js";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [creating, setCreating] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2500);
  };

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await taskApi.getAll();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleCreate = async (form) => {
    setCreating(true);
    try {
      const newTask = await taskApi.create(form);
      setTasks((prev) => [newTask, ...prev]);
      showToast("Task created");
    } catch (err) {
      showToast(err.message, "error");
      throw err;
    } finally {
      setCreating(false);
    }
  };

  const handleUpdate = async (id, form) => {
    try {
      const updated = await taskApi.update(id, form);
      setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
      showToast("Task updated");
    } catch (err) {
      showToast(err.message, "error");
      throw err;
    }
  };

  const handleDelete = async (id) => {
    try {
      await taskApi.remove(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      showToast("Task deleted");
    } catch (err) {
      showToast(err.message, "error");
      throw err;
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Manager</h1>
        <p>Full CRUD — React frontend talking to an Express + MongoDB backend</p>
      </header>

      <main className="app-main">
        <TaskForm onCreate={handleCreate} creating={creating} />
        <TaskList
          tasks={tasks}
          loading={loading}
          error={error}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
          onRetry={fetchTasks}
        />
      </main>

      {toast && <div className={`toast toast-${toast.type}`}>{toast.message}</div>}
    </div>
  );
}
