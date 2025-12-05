import apiClient from '../lib/apiClient';
export async function getStaff(params = {}) {
  const res = await apiClient.get('/staff', { params });
  return res.data;
}
