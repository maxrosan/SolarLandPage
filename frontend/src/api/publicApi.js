import client from './client';

export const publicApi = {
  getCities: (search = '') => {
    const params = search ? `?search=${encodeURIComponent(search)}` : '';
    return client.get(`/public/cities${params}`, { skipAuth: true });
  },

  simulate: (data) => {
    return client.post('/public/simulate', data, { skipAuth: true });
  },

  createLead: (data) => {
    return client.post('/public/leads', data, { skipAuth: true });
  },
};
