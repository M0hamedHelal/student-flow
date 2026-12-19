import { STATUSES, STATUS_KEY } from '../../utils/constants';

export default function TaskStatusStats({ tasks }) {
  return (
    <section className="panel">
      <h3>Tasks by Status</h3>
      {STATUSES.map((status) => {
        const count = tasks.filter((t) => t.status === status).length;
        const percent = tasks.length ? ((count / tasks.length) * 100).toFixed(1) : 0;
        return (
          <div className="status-row" key={status}>
            <div className="status-row-head">
              <span>{status}</span>
              <span>{count} ({percent}%)</span>
            </div>
            <div className="bar">
              <div
                className={`bar-fill fill-${STATUS_KEY[status]}`}
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        );
      })}
    </section>
  );
}