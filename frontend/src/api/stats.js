import api from './axios';

export const statsAPI = {
  getHabitStats: async (habitId, timeframe = 30) => {
    const response = await api.get(`/habits/${habitId}/stats`, {
      params: { timeframe }
    });
    return response.data;
  },

  getAllStats: async (timeframe = 30) => {
    const response = await api.get('/habits/stats/all', {
      params: { timeframe }
    });
    return response.data;
  }
};
