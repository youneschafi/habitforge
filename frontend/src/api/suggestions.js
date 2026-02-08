import api from './axios';

export const suggestionsAPI = {
  getSuggestions: async () => {
    const response = await api.get('/suggestions');
    return response.data;
  },

  applySuggestion: async (habitId, adjustment) => {
    const response = await api.post('/suggestions/apply', {
      habitId,
      adjustment
    });
    return response.data;
  }
};