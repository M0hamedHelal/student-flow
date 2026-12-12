import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import useCourses from '../hooks/useCourses';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import EmptyState from '../components/common/EmptyState';
import CourseCard from '../components/courses/CourseCard';
import CourseForm from '../components/courses/CourseForm';
import '../styles/courses.css';

export default function CoursesPage() {
  const { courses, loading, error, reload, addCourse, editCourse, removeCourse } =
    useCourses();

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);
  const [notice, setNotice] = useState(null);

  // إخفاء رسالة النجاح أو الخطأ بعد 3 ثواني
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 3000);
    return () => clearTimeout(timer);
  }, [notice]);

  const openAdd = () => {
    setEditing(null);
    setFormError(null);
    setFormOpen(true);
  };

  const openEdit = (course) => {
    setEditing(course);
    setFormError(null);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditing(null);
    setFormError(null);
  };

  const handleSubmit = async (payload) => {
    try {
      setSubmitting(true);
      setFormError(null);
      if (editing) {
        await editCourse(editing.id, payload);
        setNotice({ type: 'success', text: 'Course updated successfully' });
      } else {
        await addCourse(payload);
        setNotice({ type: 'success', text: 'Course added successfully' });
      }
      closeForm();
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (course) => {
    if (!window.confirm(`Delete "${course.name}"? This cannot be undone.`)) return;
    try {
      await removeCourse(course.id);
      setNotice({ type: 'success', text: 'Course deleted successfully' });
    } catch (err) {
      setNotice({ type: 'error', text: err.message });
    }
  };

  if (loading) return <Loader text="Loading courses..." />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;

  return (
    <div>
      <div className="courses-header">
        <div>
          <h2>My Courses</h2>
          <p className="courses-count">{courses.length} courses</p>
        </div>
        <button className="course-btn course-btn-primary" onClick={openAdd}>
          <Plus size={18} /> Add Course
        </button>
      </div>

      {notice && (
        <div className={`course-notice ${notice.type}`} role="status">
          {notice.text}
        </div>
      )}

      {courses.length === 0 ? (
        <EmptyState
          title="No courses yet"
          text="Click the Add Course button to create your first course."
        />
      ) : (
        <div className="course-grid">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onEdit={openEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {formOpen && (
        <CourseForm
          initialValues={editing}
          onSubmit={handleSubmit}
          onCancel={closeForm}
          submitting={submitting}
          error={formError}
        />
      )}
    </div>
  );
}