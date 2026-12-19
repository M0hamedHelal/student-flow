import { STATUS_KEY } from '../../utils/constants';

export function PriorityBadge({ priority }) {
  return (
    <span className={`badge priority-${priority.toLowerCase()}`}>{priority}</span>
  );
}

export function StatusBadge({ status }) {
  return <span className={`badge badge-${STATUS_KEY[status]}`}>{status}</span>;
}

// لون ثابت لكل مادة عشان الجدول يبان مقسّم بصرياً
export function CourseChip({ course }) {
  if (!course) return <span className="task-meta">Unknown course</span>;
  return (
    <div className="course-cell">
      <span className={`course-chip course-tone-${course.id % 6}`}>{course.code}</span>
      <span className="course-cell-name">{course.name}</span>
    </div>
  );
}
