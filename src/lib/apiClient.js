import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_BASE_URL 

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const normalized = {
      message:
        error?.response?.data?.message || error?.message || 'Unexpected error',
      status: error?.response?.status,
      data: error?.response?.data,
    };
    return Promise.reject(normalized);
  }
);

export default apiClient;
