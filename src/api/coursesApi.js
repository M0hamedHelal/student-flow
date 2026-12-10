import axiosInstance from './axiosInstance';
import { USE_MOCK, delay, mockCourses } from './mockData';

export async function getCourses() {
  if (USE_MOCK) {
    await delay();
    return mockCourses;
  }
  const { data } = await axiosInstance.get('/courses');
  return data;
}