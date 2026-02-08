import api from './axios';

export const habitsAPI = {
  getHabits: async (params) => {
    const response = await api.get('/habits', { params });
    return response.data;
  },

  getHabit: async (id) => {
    const response = await api.get(`/habits/${id}`);
    return response.data;
  },

  createHabit: async (data) => {
    const response = await api.post('/habits', data);
    return response.data;
  },

  updateHabit: async (id, data) => {
    const response = await api.put(`/habits/${id}`, data);
    return response.data;
  },

  deleteHabit: async (id) => {
    const response = await api.delete(`/habits/${id}`);
    return response.data;
  },

  checkIn: async (id, data) => {
    const response = await api.post(`/habits/${id}/checkin`, data);
    return response.data;
  },

  getStats: async (id) => {
    const response = await api.get(`/habits/${id}/stats`);
    return response.data;
  }
};