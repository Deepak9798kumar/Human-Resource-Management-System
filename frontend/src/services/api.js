import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://human-resource-management-system-backend-snpw.onrender.com';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Employee APIs
export const employeeAPI = {
  getAll: () => api.get('/api/employees/'),
  getById: (id) => api.get(`/api/employees/${id}/`),
  create: (data) => api.post('/api/employees/', data),
  delete: (id) => api.delete(`/api/employees/${id}/`),
};

// Attendance APIs
export const attendanceAPI = {
  getAll: (params) => api.get('/api/attendance/', { params }),
  create: (data) => api.post('/api/attendance/', data),
  getSummary: (employeeId) => api.get(`/api/attendance/employee/${employeeId}/summary/`),
};

// Dashboard APIs
export const dashboardAPI = {
  getStats: () => api.get('/api/dashboard/stats/'),
};

export default api;
