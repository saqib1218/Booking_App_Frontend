import apiClient from '../lib/apiClient';
export async function getHotels(params = {}) {
  const res = await apiClient.get('/hotels', { params });
  return res.data;
}
