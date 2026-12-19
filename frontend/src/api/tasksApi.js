import axiosInstance from './axiosInstance';
import { USE_MOCK, delay, mockTasks } from './mockData';

export async function getTasks() {
  if (USE_MOCK) {
    await delay();
    return mockTasks;
  }
  const { data } = await axiosInstance.get('/tasks');
  return data;
}