import axiosInstance from './axiosInstance';
import { USE_MOCK, delay, mockTasks } from './mockData';

// ملف مستقل لعمليات الإضافة والتعديل والحذف على المهام.
// في وضع الـ mock بنعدّل نفس array الـ mockTasks في مكانها،
// فـ getTasks في tasksApi.js (والـ Dashboard) بيشوفوا التغييرات تلقائياً.

const now = () => new Date().toISOString();

export async function getTaskById(id) {
  if (USE_MOCK) {
    await delay();
    const task = mockTasks.find((t) => t.id === Number(id));
    if (!task) throw new Error('Task not found');
    return { ...task };
  }
  const { data } = await axiosInstance.get(`/tasks/${id}`);
  return data;
}

export async function createTask(payload) {
  const body = { ...payload, updatedAt: now() };
  if (USE_MOCK) {
    await delay();
    const id = Math.max(0, ...mockTasks.map((t) => t.id)) + 1;
    const task = { ...body, id };
    mockTasks.push(task);
    return { ...task };
  }
  const { data } = await axiosInstance.post('/tasks', body);
  return data;
}

export async function updateTask(id, payload) {
  const body = { ...payload, updatedAt: now() };
  if (USE_MOCK) {
    await delay();
    const index = mockTasks.findIndex((t) => t.id === Number(id));
    if (index === -1) throw new Error('Task not found');
    mockTasks[index] = { ...mockTasks[index], ...body };
    return { ...mockTasks[index] };
  }
  const { data } = await axiosInstance.put(`/tasks/${id}`, body);
  return data;
}

// تغيير الحالة بس: PATCH بدل PUT
export async function updateTaskStatus(id, status) {
  const body = { status, updatedAt: now() };
  if (USE_MOCK) {
    await delay(250);
    const index = mockTasks.findIndex((t) => t.id === Number(id));
    if (index === -1) throw new Error('Task not found');
    mockTasks[index] = { ...mockTasks[index], ...body };
    return { ...mockTasks[index] };
  }
  const { data } = await axiosInstance.patch(`/tasks/${id}`, body);
  return data;
}

export async function deleteTask(id) {
  if (USE_MOCK) {
    await delay();
    const index = mockTasks.findIndex((t) => t.id === Number(id));
    if (index !== -1) mockTasks.splice(index, 1);
    return;
  }
  await axiosInstance.delete(`/tasks/${id}`);
}
