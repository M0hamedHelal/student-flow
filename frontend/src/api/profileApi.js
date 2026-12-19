import axiosInstance from './axiosInstance';
import { USE_MOCK, delay } from './mockData';

const STORAGE_KEY = 'student-flow-profile';

const DEFAULT_PROFILE = {
  name: 'Student Name',
  email: 'student@university.edu',
  university: 'Cairo University',
  major: 'Computer Science',
};

// في وضع الـ mock بنخزّن البيانات في localStorage عشان التعديل يفضل بعد Refresh
function readStored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...DEFAULT_PROFILE, ...JSON.parse(raw) } : { ...DEFAULT_PROFILE };
  } catch {
    return { ...DEFAULT_PROFILE };
  }
}

export async function getProfile() {
  if (USE_MOCK) {
    await delay(400);
    return readStored();
  }
  const { data } = await axiosInstance.get('/profile');
  return data;
}

export async function updateProfile(payload) {
  if (USE_MOCK) {
    await delay(400);
    const updated = { ...readStored(), ...payload };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  }
  const { data } = await axiosInstance.put('/profile', payload);
  return data;
}
