import api from './axios';

export const dashboardAPI = {
  getToday: async () => {
    const response = await api.get('/dashboard/today');
    return response.data;
  },

  getStats: async () => {
    const response = await api.get('/dashboard/stats');
    return response.data;
  }
};