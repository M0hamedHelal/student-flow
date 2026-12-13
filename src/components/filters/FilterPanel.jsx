import { RotateCcw } from 'lucide-react';
import { STATUSES, PRIORITIES } from '../../utils/constants';
import '../../styles/filters.css';

export default function FilterPanel({ filters, courses, onChange, onReset, hasActiveFilters }) {
  return (
    <div className="filter-panel">
      <div className="filter-field">
        <label htmlFor="filter-status">Status</label>
        <select id="filter-status" value={filters.status} onChange={(e) => onChange('status', e.target.value)}>
          <option value="all">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="filter-field">
        <label htmlFor="filter-priority">Priority</label>
        <select id="filter-priority" value={filters.priority} onChange={(e) => onChange('priority', e.target.value)}>
          <option value="all">All priorities</option>
          {PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>

      <div className="filter-field">
        <label htmlFor="filter-course">Course</label>
        <select id="filter-course" value={filters.courseId} onChange={(e) => onChange('courseId', e.target.value)}>
          <option value="all">All courses</option>
          {courses.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      {hasActiveFilters && (
        <button type="button" className="filter-reset" onClick={onReset}>
          <RotateCcw size={14} /> Reset
        </button>
      )}
    </div>
  );
}
