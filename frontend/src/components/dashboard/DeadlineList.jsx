import { Link } from 'react-router-dom';
import { formatDate, isOverdue } from '../../utils/formatDate';
import EmptyState from '../common/EmptyState';

export default function DeadlineList({ tasks, coursesById }) {
  const upcoming = tasks
    .filter((t) => t.status !== 'Completed')
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 5);

  return (
    <section className="panel">
      <h3>Upcoming Deadlines</h3>
      {upcoming.length === 0 ? (
        <EmptyState title="No upcoming deadlines" text="You are all caught up." />
      ) : (
        <ul className="task-list">
          {upcoming.map((task) => (
            <li key={task.id}>
              <Link to={`/tasks/${task.id}`} className="task-item">
                <div>
                  <div className="task-title">{task.title}</div>
                  <div className="task-meta">
                    {coursesById[task.courseId]?.name ?? 'Unknown course'}
                  </div>
                </div>
                <div className="task-side">
                  <span className={`badge priority-${task.priority.toLowerCase()}`}>
                    {task.priority}
                  </span>
                  <div className={isOverdue(task.dueDate) ? 'task-meta overdue' : 'task-meta'}>
                    {isOverdue(task.dueDate) ? 'Overdue · ' : ''}
                    {formatDate(task.dueDate)}
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}