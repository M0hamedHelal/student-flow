import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Pencil, Trash2, User, ListChecks } from 'lucide-react';
import { getCourseById, updateCourse, deleteCourse } from '../api/coursesApi';
import { getTasks } from '../api/tasksApi';
import { STATUS_KEY } from '../utils/constants';
import { formatDate, isOverdue } from '../utils/formatDate';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import EmptyState from '../components/common/EmptyState';
import CourseForm from '../components/courses/CourseForm';
import '../styles/courses.css';

export default function CourseDetailsPage() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tick, setTick] = useState(0);

  const [formOpen, setFormOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);
  const [actionError, setActionError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        setLoading(true);
        setError(null);
        const [courseData, tasksData] = await Promise.all([
          getCourseById(courseId),
          getTasks(),
        ]);
        if (!ignore) {
          setCourse(courseData);
          // مهام المادة دي بس
          setTasks(
            tasksData.filter((t) => String(t.courseId) === String(courseData.id))
          );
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
  }, [courseId, tick]);

  const handleUpdate = async (payload) => {
    try {
      setSubmitting(true);
      setFormError(null);
      const updated = await updateCourse(course.id, payload);
      setCourse(updated);
      setFormOpen(false);
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${course.name}"? This cannot be undone.`)) return;
    try {
      setActionError(null);
      await deleteCourse(course.id);
      navigate('/courses');
    } catch (err) {
      setActionError(err.message);
    }
  };

  if (loading) return <Loader text="Loading course..." />;
  if (error) {
    return (
      <div>
        <Link to="/courses" className="course-back">
          <ArrowLeft size={16} /> Back to courses
        </Link>
        <ErrorMessage message={error} onRetry={() => setTick((t) => t + 1)} />
      </div>
    );
  }

  return (
    <div>
      <Link to="/courses" className="course-back">
        <ArrowLeft size={16} /> Back to courses
      </Link>

      <div className="course-detail-head">
        <div>
          <span className="course-code">{course.code}</span>
          <h2>{course.name}</h2>
        </div>
        <div className="course-detail-actions">
          <button
            className="course-btn"
            onClick={() => {
              setFormError(null);
              setFormOpen(true);
            }}
          >
            <Pencil size={15} /> Edit
          </button>
          <button className="course-btn course-btn-danger" onClick={handleDelete}>
            <Trash2 size={15} /> Delete
          </button>
        </div>
      </div>

      {actionError && <div className="course-notice error">{actionError}</div>}

      <section className="panel course-detail-panel">
        <div className="course-info-grid">
          <div>
            <div className="course-info-label">Instructor</div>
            <div className="course-info-value">
              <User size={14} /> {course.instructor}
            </div>
          </div>
          <div>
            <div className="course-info-label">Course code</div>
            <div className="course-info-value">{course.code}</div>
          </div>
          <div>
            <div className="course-info-label">Tasks</div>
            <div className="course-info-value">
              <ListChecks size={14} /> {tasks.length}
            </div>
          </div>
        </div>
        <div className="course-info-label">Description</div>
        <p className="course-detail-text">
          {course.description || 'No description provided.'}
        </p>
      </section>

      <section className="panel">
        <h3>Tasks for this course</h3>
        {tasks.length === 0 ? (
          <EmptyState
            title="No tasks for this course"
            text="Tasks linked to this course will appear here."
          />
        ) : (
          <ul className="task-list">
            {tasks.map((task) => (
              <li key={task.id}>
                <Link to={`/tasks/${task.id}`} className="task-item">
                  <div>
                    <div className="task-title">{task.title}</div>
                    <div
                      className={
                        isOverdue(task.dueDate) && task.status !== 'Completed'
                          ? 'task-meta overdue'
                          : 'task-meta'
                      }
                    >
                      Due {formatDate(task.dueDate)}
                    </div>
                  </div>
                  <div className="task-side">
                    <span className={`badge priority-${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>{' '}
                    <span className={`badge badge-${STATUS_KEY[task.status]}`}>
                      {task.status}
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      {formOpen && (
        <CourseForm
          initialValues={course}
          onSubmit={handleUpdate}
          onCancel={() => setFormOpen(false)}
          submitting={submitting}
          error={formError}
        />
      )}
    </div>
  );
}