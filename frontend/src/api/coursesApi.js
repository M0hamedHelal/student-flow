import axiosInstance from './axiosInstance';

export async function getCourses() {
  const { data } = await axiosInstance.get('/courses');
  return data;
}

export async function getCourseById(id) {
  const { data } = await axiosInstance.get(`/courses/${id}`);
  return data;
}

export async function createCourse(payload) {
  const { data } = await axiosInstance.post('/courses', payload);
  return data;
}

export async function updateCourse(id, payload) {
  const { data } = await axiosInstance.put(`/courses/${id}`, payload);
  return data;
}

export async function deleteCourse(id) {
  await axiosInstance.delete(`/courses/${id}`);
}