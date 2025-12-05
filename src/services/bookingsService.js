import apiClient from '../lib/apiClient';


export async function createBooking(payload) {
  if (!payload || typeof payload !== 'object') {
    throw new Error('payload object is required');
  }
  const res = await apiClient.post('/bookings', payload);
  return res.data;
}
