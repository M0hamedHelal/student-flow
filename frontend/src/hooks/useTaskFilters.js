import { useMemo, useState } from 'react';

// نحوّل الأولوية لرقم عشان نقدر نرتب بيها (Low < Medium < High)
const PRIORITY_RANK = { Low: 1, Medium: 2, High: 3 };

// 'all' معناها: من غير فلترة على الحقل ده
export const DEFAULT_FILTERS = {
  search: '',
  status: 'all',
  priority: 'all',
  courseId: 'all',
  sortBy: 'dueDate-asc',
};

// دالة صافية (pure): بتاخد المهام والفلاتر وترجّع القايمة المفلترة والمرتبة
export function applyTaskFilters(tasks, filters) {
  const term = filters.search.trim().toLowerCase();

  // الفلترة: المهمة تفضل بس لو حققت كل الشروط مع بعض (دمج الفلاتر)
  const result = tasks.filter((task) => {
    const matchesSearch = !term || task.title.toLowerCase().includes(term);
    const matchesStatus = filters.status === 'all' || task.status === filters.status;
    const matchesPriority = filters.priority === 'all' || task.priority === filters.priority;
    const matchesCourse =
      filters.courseId === 'all' || Number(task.courseId) === Number(filters.courseId);
    return matchesSearch && matchesStatus && matchesPriority && matchesCourse;
  });

  // filter رجّعت array جديدة، فالـ sort هنا مش بيعدّل الـ array الأصلية
  return result.sort((a, b) => {
    switch (filters.sortBy) {
      case 'dueDate-desc':
        return new Date(b.dueDate) - new Date(a.dueDate);
      case 'priority-desc':
        return PRIORITY_RANK[b.priority] - PRIORITY_RANK[a.priority];
      case 'priority-asc':
        return PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
      case 'dueDate-asc':
      default:
        return new Date(a.dueDate) - new Date(b.dueDate);
    }
  });
}

export default function useTaskFilters(tasks) {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  // بيغيّر فلتر واحد ويسيب الباقي زي ما هو
  const updateFilter = (name, value) =>
    setFilters((prev) => ({ ...prev, [name]: value }));

  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  // بنعيد الحساب بس لما المهام أو الفلاتر يتغيروا
  const filteredTasks = useMemo(() => applyTaskFilters(tasks, filters), [tasks, filters]);

  const hasActiveFilters =
    filters.search !== '' ||
    filters.status !== 'all' ||
    filters.priority !== 'all' ||
    filters.courseId !== 'all';

  return { filters, updateFilter, resetFilters, filteredTasks, hasActiveFilters };
}
