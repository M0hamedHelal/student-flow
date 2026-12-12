import { useEffect, useState } from 'react';
import {
  getCourses,
  createCourse,
  updateCourse,
  deleteCourse,
} from '../api/coursesApi';

export default function useCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        setLoading(true);
        setError(null);
        const data = await getCourses();
        if (!ignore) setCourses(data);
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

  const addCourse = async (payload) => {
    const created = await createCourse(payload);
    setCourses((prev) => [...prev, created]);
    return created;
  };

  const editCourse = async (id, payload) => {
    const updated = await updateCourse(id, payload);
    setCourses((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
    return updated;
  };

  const removeCourse = async (id) => {
    await deleteCourse(id);
    setCourses((prev) => prev.filter((c) => c.id !== id));
  };

  return {
    courses,
    loading,
    error,
    reload: () => setTick((t) => t + 1),
    addCourse,
    editCourse,
    removeCourse,
  };
}