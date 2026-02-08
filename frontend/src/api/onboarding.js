import api from './axios';

export const onboardingAPI = {
  getCategories: async () => {
    const response = await api.get('/onboarding/categories');
    return response.data;
  },

  getTemplates: async (category, level) => {
    const response = await api.get('/onboarding/templates', {
      params: { category, level }
    });
    return response.data;
  },

  createFromTemplate: async (data) => {
    const response = await api.post('/onboarding/create', data);
    return response.data;
  }
};