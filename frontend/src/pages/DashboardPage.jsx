import useDashboardData from '../hooks/useDashboardData';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import StatCard from '../components/dashboard/StatCard';
import TaskStatusStats from '../components/dashboard/TaskStatusStats';
import DeadlineList from '../components/dashboard/DeadlineList';
import RecentTasks from '../components/dashboard/RecentTasks';

export default function DashboardPage() {
  const { courses, tasks, loading, error, reload } = useDashboardData();

  if (loading) return <Loader text="Loading dashboard..." />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;

  const coursesById = Object.fromEntries(courses.map((c) => [c.id, c]));
  const completed = tasks.filter((t) => t.status === 'Completed').length;

  return (
    <div>
      <section className="stat-grid">
        <StatCard label="Total Courses" value={courses.length} to="/courses" />
        <StatCard label="Total Tasks" value={tasks.length} to="/tasks" />
        <StatCard label="Completed" value={completed} />
        <StatCard label="Pending" value={tasks.length - completed} />
      </section>

      <section className="dashboard-grid">
        <TaskStatusStats tasks={tasks} />
        <DeadlineList tasks={tasks} coursesById={coursesById} />
        <RecentTasks tasks={tasks} coursesById={coursesById} />
      </section>
    </div>
  );
}