import { useEffect, useState } from 'react';
import { getTasks } from '../api/tasksApi';
import {
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
} from '../api/taskActionsApi';

export default function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        setLoading(true);
        setError(null);
        const data = await getTasks();
        if (!ignore) setTasks([...data]); // نسخة، عشان الـ state ميبقاش نفس array الـ mock
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, [tick]);

  const addTask = async (payload) => {
    const created = await createTask(payload);
    setTasks((prev) => [...prev, created]);
    return created;
  };

  const editTask = async (id, payload) => {
    const updated = await updateTask(id, payload);
    setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    return updated;
  };

  const changeStatus = async (id, status) => {
    const updated = await updateTaskStatus(id, status);
    setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    return updated;
  };

  const removeTask = async (id) => {
    await deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return {
    tasks,
    loading,
    error,
    reload: () => setTick((t) => t + 1),
    addTask,
    editTask,
    changeStatus,
    removeTask,
  };
}
