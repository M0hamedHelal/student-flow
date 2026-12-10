import { Link } from 'react-router-dom';
import { STATUS_KEY } from '../../utils/constants';
import { formatDate } from '../../utils/formatDate';
import EmptyState from '../common/EmptyState';

export default function RecentTasks({ tasks, coursesById }) {
  const recent = [...tasks]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 5);

  return (
    <section className="panel">
      <h3>Recently Updated</h3>
      {recent.length === 0 ? (
        <EmptyState title="No tasks yet" text="Add your first task to see it here." />
      ) : (
        <ul className="task-list">
          {recent.map((task) => (
            <li key={task.id}>
              <Link to={`/tasks/${task.id}`} className="task-item">
                <div>
                  <div className="task-title">{task.title}</div>
                  <div className="task-meta">
                    {coursesById[task.courseId]?.name ?? 'Unknown course'} · Updated{' '}
                    {formatDate(task.updatedAt)}
                  </div>
                </div>
                <span className={`badge badge-${STATUS_KEY[task.status]}`}>
                  {task.status}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}