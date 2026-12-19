import { Link } from 'react-router-dom';
import { User, Pencil, Trash2 } from 'lucide-react';

export default function CourseCard({ course, onEdit, onDelete }) {
  return (
    <article className="course-card">
      <span className="course-code">{course.code}</span>

      <Link to={`/courses/${course.id}`} className="course-name">
        {course.name}
      </Link>

      <div className="course-instructor">
        <User size={16} />
        {course.instructor}
      </div>

      <p className="course-desc">{course.description || 'No description'}</p>

      <div className="course-actions">
        <button type="button" className="course-btn" onClick={() => onEdit(course)}>
          <Pencil size={15} /> Edit
        </button>
        <button
          type="button"
          className="course-btn course-btn-danger"
          onClick={() => onDelete(course)}
        >
          <Trash2 size={15} /> Delete
        </button>
      </div>
    </article>
  );
}