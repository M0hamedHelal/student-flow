import { useEffect, useRef, useState } from 'react';

const EMPTY = { name: '', code: '', instructor: '', description: '' };

export default function CourseForm({
  initialValues,
  onSubmit,
  onCancel,
  submitting = false,
  error = null,
}) {
  const [values, setValues] = useState({ ...EMPTY, ...initialValues });
  const [errors, setErrors] = useState({});
  const nameRef = useRef(null);
  const isEdit = Boolean(initialValues?.id);

  // تركيز تلقائي على أول حقل عند فتح الفورم
  useEffect(() => {
    nameRef.current?.focus();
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
    if (!values.name.trim()) next.name = 'Course name is required';
    if (!values.code.trim()) next.code = 'Course code is required';
    if (!values.instructor.trim()) next.instructor = 'Instructor is required';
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
      name: values.name.trim(),
      code: values.code.trim().toUpperCase(),
      instructor: values.instructor.trim(),
      description: values.description.trim(),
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
        <h3>{isEdit ? 'Edit Course' : 'Add Course'}</h3>

        {error && <div className="course-notice error">{error}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="course-field">
            <label htmlFor="course-name">Course name</label>
            <input
              id="course-name"
              name="name"
              ref={nameRef}
              value={values.name}
              onChange={handleChange}
              placeholder="e.g. Database Systems"
            />
            {errors.name && <span className="course-field-error">{errors.name}</span>}
          </div>

          <div className="course-field">
            <label htmlFor="course-code">Course code</label>
            <input
              id="course-code"
              name="code"
              value={values.code}
              onChange={handleChange}
              placeholder="e.g. CS301"
            />
            {errors.code && <span className="course-field-error">{errors.code}</span>}
          </div>

          <div className="course-field">
            <label htmlFor="course-instructor">Instructor</label>
            <input
              id="course-instructor"
              name="instructor"
              value={values.instructor}
              onChange={handleChange}
              placeholder="e.g. Dr. Ahmed"
            />
            {errors.instructor && (
              <span className="course-field-error">{errors.instructor}</span>
            )}
          </div>

          <div className="course-field">
            <label htmlFor="course-description">Description</label>
            <textarea
              id="course-description"
              name="description"
              rows={3}
              value={values.description}
              onChange={handleChange}
              placeholder="Short description of the course"
            />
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
              {submitting ? 'Saving...' : isEdit ? 'Save changes' : 'Add course'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}