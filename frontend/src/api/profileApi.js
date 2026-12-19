import axiosInstance from './axiosInstance';

export async function getProfile() {
  const { data } = await axiosInstance.get('/profile');
  return data;
}

export async function updateProfile(payload) {
  const { data } = await axiosInstance.put('/profile', payload);
  return data;
}
