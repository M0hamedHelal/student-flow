import { useEffect, useState } from 'react';
import { getCourses } from '../api/coursesApi';
import { getTasks } from '../api/tasksApi';

export default function useDashboardData() {
  const [courses, setCourses] = useState([]);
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
        const [coursesData, tasksData] = await Promise.all([
          getCourses(),
          getTasks(),
        ]);
        if (!ignore) {
          setCourses(coursesData);
          setTasks(tasksData);
        }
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

  return { courses, tasks, loading, error, reload: () => setTick((t) => t + 1) };
}