import axiosInstance from './axiosInstance';

export async function getTasks() {
  const { data } = await axiosInstance.get('/tasks');
  return data;
}