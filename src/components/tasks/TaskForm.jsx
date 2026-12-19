import { useEffect, useRef, useState } from 'react';
import { STATUSES, PRIORITIES } from '../../utils/constants';
import '../../styles/courses.css';
import '../../styles/tasks.css';

const EMPTY = {
  title: '',
  description: '',
  courseId: '',
  dueDate: '',
  priority: 'Medium',
  status: 'To Do',
};

export default function TaskForm({
  initialValues,
  courses,
  onSubmit,
  onCancel,
  submitting = false,
  error = null,
}) {
  const [values, setValues] = useState({
    ...EMPTY,
    ...initialValues,
    courseId: initialValues?.courseId ? String(initialValues.courseId) : '',
  });
  const [errors, setErrors] = useState({});
  const titleRef = useRef(null);
  const isEdit = Boolean(initialValues?.id);

  // تركيز تلقائي على أول حقل
  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  // قفل الفورم بزر Escape
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onCancel]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!values.title.trim()) next.title = 'Title is required';
    if (!values.courseId) next.courseId = 'Please choose a course';
    if (!values.dueDate) next.dueDate = 'Due date is required';
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = validate();
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }
    onSubmit({
      title: values.title.trim(),
      description: values.description.trim(),
      courseId: Number(values.courseId),
      dueDate: values.dueDate,
      priority: values.priority,
      status: values.status,
    });
  };

  return (
    <div
      className="course-modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div className="course-modal" role="dialog" aria-modal="true">
        <h3>{isEdit ? 'Edit Task' : 'Add Task'}</h3>

        {error && <div className="course-notice error">{error}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="course-field">
            <label htmlFor="task-title">Title</label>
            <input
              id="task-title"
              name="title"
              ref={titleRef}
              value={values.title}
              onChange={handleChange}
              placeholder="e.g. Database Assignment 1"
            />
            {errors.title && <span className="course-field-error">{errors.title}</span>}
          </div>

          <div className="course-field">
            <label htmlFor="task-description">Description</label>
            <textarea
              id="task-description"
              name="description"
              rows={3}
              value={values.description}
              onChange={handleChange}
              placeholder="What needs to be done?"
            />
          </div>

          <div className="course-field">
            <label htmlFor="task-course">Course</label>
            <select
              id="task-course"
              name="courseId"
              value={values.courseId}
              onChange={handleChange}
            >
              <option value="">Select a course</option>
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.code} · {course.name}
                </option>
              ))}
            </select>
            {errors.courseId && (
              <span className="course-field-error">{errors.courseId}</span>
            )}
          </div>

          <div className="task-form-row">
            <div className="course-field">
              <label htmlFor="task-due">Due date</label>
              <input
                id="task-due"
                name="dueDate"
                type="date"
                value={values.dueDate}
                onChange={handleChange}
              />
              {errors.dueDate && (
                <span className="course-field-error">{errors.dueDate}</span>
              )}
            </div>

            <div className="course-field">
              <label htmlFor="task-priority">Priority</label>
              <select
                id="task-priority"
                name="priority"
                value={values.priority}
                onChange={handleChange}
              >
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            <div className="course-field">
              <label htmlFor="task-status">Status</label>
              <select
                id="task-status"
                name="status"
                value={values.status}
                onChange={handleChange}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="course-form-actions">
            <button type="button" className="course-btn" onClick={onCancel}>
              Cancel
            </button>
            <button
              type="submit"
              className="course-btn course-btn-primary"
              disabled={submitting}
            >
              {submitting ? 'Saving...' : isEdit ? 'Save changes' : 'Add task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
