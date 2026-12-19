import { Link } from 'react-router-dom';
import { Pencil, Trash2 } from 'lucide-react';
import { STATUSES } from '../../utils/constants';
import { formatDate, isOverdue } from '../../utils/formatDate';
import { PriorityBadge, CourseChip } from './TaskBadges';
import '../../styles/tasks.css';

export default function TaskTable({
  tasks,
  coursesById,
  onStatusChange,
  onEdit,
  onDelete,
  updatingId,
}) {
  return (
    <div className="table-wrap">
      <table className="task-table">
        <thead>
          <tr>
            <th>Task</th>
            <th>Course</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Due date</th>
            <th className="col-actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => {
            const overdue = task.status !== 'Completed' && isOverdue(task.dueDate);
            return (
              <tr key={task.id}>
                <td data-label="Task">
                  <Link to={`/tasks/${task.id}`} className="task-link">
                    {task.title}
                  </Link>
                  {task.description && (
                    <div className="task-desc">{task.description}</div>
                  )}
                </td>
                <td data-label="Course">
                  <CourseChip course={coursesById[task.courseId]} />
                </td>
                <td data-label="Priority">
                  <PriorityBadge priority={task.priority} />
                </td>
                <td data-label="Status">
                  <select
                    className="status-select"
                    value={task.status}
                    disabled={updatingId === task.id}
                    onChange={(e) => onStatusChange(task, e.target.value)}
                    aria-label={`Status of ${task.title}`}
                  >
                    {STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </td>
                <td data-label="Due date">
                  <span className={overdue ? 'overdue' : undefined}>
                    {formatDate(task.dueDate)}
                    {overdue && ' · Overdue'}
                  </span>
                </td>
                <td data-label="Actions" className="col-actions">
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => onEdit(task)}
                    aria-label={`Edit ${task.title}`}
                    title="Edit"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    type="button"
                    className="icon-btn icon-btn-danger"
                    onClick={() => onDelete(task)}
                    aria-label={`Delete ${task.title}`}
                    title="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
