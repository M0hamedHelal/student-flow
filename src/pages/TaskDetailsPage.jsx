import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Pencil, Trash2, CalendarDays, Flag, BookOpen } from 'lucide-react';
import { getTaskById, updateTask, deleteTask } from '../api/taskActionsApi';
import { getCourses } from '../api/coursesApi';
import { formatDate, isOverdue } from '../utils/formatDate';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import ConfirmModal from '../components/common/ConfirmModal';
import TaskForm from '../components/tasks/TaskForm';
import { PriorityBadge, StatusBadge, CourseChip } from '../components/tasks/TaskBadges';
import '../styles/courses.css';
import '../styles/tasks.css';

export default function TaskDetailsPage() {
  const { taskId } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState(null);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tick, setTick] = useState(0);

  const [formOpen, setFormOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [actionError, setActionError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        setLoading(true);
        setError(null);
        const [taskData, coursesData] = await Promise.all([
          getTaskById(taskId),
          getCourses(),
        ]);
        if (!ignore) {
          setTask(taskData);
          setCourses(coursesData);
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
  }, [taskId, tick]);

  const handleUpdate = async (payload) => {
    try {
      setSubmitting(true);
      setFormError(null);
      const updated = await updateTask(task.id, payload);
      setTask(updated);
      setFormOpen(false);
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      setActionError(null);
      await deleteTask(task.id);
      navigate('/tasks');
    } catch (err) {
      setActionError(err.message);
      setDeleting(false);
      setConfirmOpen(false);
    }
  };

  if (loading) return <Loader text="Loading task..." />;
  if (error) {
    return (
      <div>
        <Link to="/tasks" className="course-back">
          <ArrowLeft size={16} /> Back to tasks
        </Link>
        <ErrorMessage message={error} onRetry={() => setTick((t) => t + 1)} />
      </div>
    );
  }

  const course = courses.find((c) => c.id === task.courseId);
  const overdue = task.status !== 'Completed' && isOverdue(task.dueDate);

  return (
    <div>
      <Link to="/tasks" className="course-back">
        <ArrowLeft size={16} /> Back to tasks
      </Link>

      <div className="course-detail-head">
        <div>
          <CourseChip course={course} />
          <h2>{task.title}</h2>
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
          <button
            className="course-btn course-btn-danger"
            onClick={() => setConfirmOpen(true)}
          >
            <Trash2 size={15} /> Delete
          </button>
        </div>
      </div>

      {actionError && <div className="course-notice error">{actionError}</div>}

      <section className="panel course-detail-panel">
        <div className="course-info-grid">
          <div>
            <div className="course-info-label">Status</div>
            <div className="course-info-value"><StatusBadge status={task.status} /></div>
          </div>
          <div>
            <div className="course-info-label">Priority</div>
            <div className="course-info-value">
              <Flag size={14} /> <PriorityBadge priority={task.priority} />
            </div>
          </div>
          <div>
            <div className="course-info-label">Due date</div>
            <div className={overdue ? 'course-info-value overdue' : 'course-info-value'}>
              <CalendarDays size={14} /> {formatDate(task.dueDate)}
              {overdue && ' · Overdue'}
            </div>
          </div>
          <div>
            <div className="course-info-label">Course</div>
            <div className="course-info-value">
              <BookOpen size={14} />{' '}
              {course ? (
                <Link to={`/courses/${course.id}`} className="task-link">
                  {course.name}
                </Link>
              ) : (
                'Unknown course'
              )}
            </div>
          </div>
        </div>
        <div className="course-info-label">Description</div>
        <p className="course-detail-text">
          {task.description || 'No description provided.'}
        </p>
        <p className="task-meta task-updated">Last updated {formatDate(task.updatedAt)}</p>
      </section>

      {formOpen && (
        <TaskForm
          initialValues={task}
          courses={courses}
          onSubmit={handleUpdate}
          onCancel={() => setFormOpen(false)}
          submitting={submitting}
          error={formError}
        />
      )}

      {confirmOpen && (
        <ConfirmModal
          title="Delete task?"
          message={`"${task.title}" will be deleted permanently. This cannot be undone.`}
          busy={deleting}
          onConfirm={handleDelete}
          onCancel={() => setConfirmOpen(false)}
        />
      )}
    </div>
  );
}
