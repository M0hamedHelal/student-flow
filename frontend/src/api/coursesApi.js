import axiosInstance from './axiosInstance';
import { USE_MOCK, delay, mockCourses } from './mockData';

let courses = [...mockCourses];
let nextId = Math.max(0, ...courses.map((c) => c.id)) + 1;

export async function getCourses() {
  if (USE_MOCK) {
    await delay();
    return [...courses];
  }
  const { data } = await axiosInstance.get('/courses');
  return data;
}

export async function getCourseById(id) {
  if (USE_MOCK) {
    await delay();
    const course = courses.find((c) => c.id === Number(id));
    if (!course) throw new Error('Course not found');
    return course;
  }
  const { data } = await axiosInstance.get(`/courses/${id}`);
  return data;
}

export async function createCourse(payload) {
  if (USE_MOCK) {
    await delay();
    const course = { ...payload, id: nextId++ };
    courses.push(course);
    return course;
  }
  const { data } = await axiosInstance.post('/courses', payload);
  return data;
}

export async function updateCourse(id, payload) {
  if (USE_MOCK) {
    await delay();
    const index = courses.findIndex((c) => c.id === Number(id));
    if (index === -1) throw new Error('Course not found');
    courses[index] = { ...courses[index], ...payload };
    return courses[index];
  }
  const { data } = await axiosInstance.put(`/courses/${id}`, payload);
  return data;
}

export async function deleteCourse(id) {
  if (USE_MOCK) {
    await delay();
    courses = courses.filter((c) => c.id !== Number(id));
    return;
  }
  await axiosInstance.delete(`/courses/${id}`);
}