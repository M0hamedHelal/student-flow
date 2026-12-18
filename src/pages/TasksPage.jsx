import { useEffect, useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import useTasks from '../hooks/useTasks';
import useCourses from '../hooks/useCourses';
import useTaskFilters from '../hooks/useTaskFilters';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import EmptyState from '../components/common/EmptyState';
import ConfirmModal from '../components/common/ConfirmModal';
import SearchBar from '../components/filters/SearchBar';
import FilterPanel from '../components/filters/FilterPanel';
import SortDropdown from '../components/filters/SortDropdown';
import TaskTable from '../components/tasks/TaskTable';
import TaskForm from '../components/tasks/TaskForm';
import '../styles/courses.css';
import '../styles/tasks.css';

export default function TasksPage() {
  const tasksState = useTasks();
  const coursesState = useCourses();
  const { tasks, addTask, editTask, changeStatus, removeTask } = tasksState;
  const { courses } = coursesState;

  const { filters, updateFilter, resetFilters, filteredTasks, hasActiveFilters } =
    useTaskFilters(tasks);

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const [notice, setNotice] = useState(null);

  // id → course عشان نجيب اسم وكود المادة لكل مهمة
  const coursesById = useMemo(
    () => Object.fromEntries(courses.map((c) => [c.id, c])),
    [courses]
  );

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

  const openEdit = (task) => {
    setEditing(task);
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
        await editTask(editing.id, payload);
        setNotice({ type: 'success', text: 'Task updated successfully' });
      } else {
        await addTask(payload);
        setNotice({ type: 'success', text: 'Task added successfully' });
      }
      closeForm();
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (task, status) => {
    try {
      setUpdatingId(task.id);
      await changeStatus(task.id, status);
      setNotice({ type: 'success', text: `"${task.title}" moved to ${status}` });
    } catch (err) {
      setNotice({ type: 'error', text: err.message });
    } finally {
      setUpdatingId(null);
    }
  };

  const handleConfirmDelete = async () => {
    try {
      setDeleting(true);
      await removeTask(toDelete.id);
      setNotice({ type: 'success', text: 'Task deleted successfully' });
    } catch (err) {
      setNotice({ type: 'error', text: err.message });
    } finally {
      setDeleting(false);
      setToDelete(null);
    }
  };

  if (tasksState.loading || coursesState.loading) {
    return <Loader text="Loading tasks..." />;
  }
  if (tasksState.error || coursesState.error) {
    return (
      <ErrorMessage
        message={tasksState.error || coursesState.error}
        onRetry={() => {
          tasksState.reload();
          coursesState.reload();
        }}
      />
    );
  }

  return (
    <div>
      <div className="courses-header">
        <div>
          <h2>My Tasks</h2>
          <p className="courses-count">
            Showing {filteredTasks.length} of {tasks.length} tasks
          </p>
        </div>
        <button className="course-btn course-btn-primary" onClick={openAdd}>
          <Plus size={18} /> Add Task
        </button>
      </div>

      {notice && (
        <div className={`course-notice ${notice.type}`} role="status">
          {notice.text}
        </div>
      )}

      <div className="filters-bar">
        <SearchBar
          value={filters.search}
          onChange={(value) => updateFilter('search', value)}
        />
        <FilterPanel
          filters={filters}
          courses={courses}
          onChange={updateFilter}
          onReset={resetFilters}
          hasActiveFilters={hasActiveFilters}
        />
        <SortDropdown
          value={filters.sortBy}
          onChange={(value) => updateFilter('sortBy', value)}
        />
      </div>

      {tasks.length === 0 ? (
        <EmptyState
          title="No tasks yet"
          text="Click the Add Task button to create your first task."
        />
      ) : filteredTasks.length === 0 ? (
        <EmptyState
          title="No tasks match your filters"
          text="Try a different search or reset the filters."
        />
      ) : (
        <TaskTable
          tasks={filteredTasks}
          coursesById={coursesById}
          updatingId={updatingId}
          onStatusChange={handleStatusChange}
          onEdit={openEdit}
          onDelete={setToDelete}
        />
      )}

      {formOpen && (
        <TaskForm
          initialValues={editing}
          courses={courses}
          onSubmit={handleSubmit}
          onCancel={closeForm}
          submitting={submitting}
          error={formError}
        />
      )}

      {toDelete && (
        <ConfirmModal
          title="Delete task?"
          message={`"${toDelete.title}" will be deleted permanently. This cannot be undone.`}
          busy={deleting}
          onConfirm={handleConfirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </div>
  );
}
