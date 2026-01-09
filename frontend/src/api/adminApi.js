import client from './client';

export const adminApi = {
  // Auth
  login: (credentials) => {
    return client.post('/auth/login', credentials, { skipAuth: true });
  },

  getMe: () => {
    return client.get('/auth/me');
  },

  // Leads
  getLeads: (status = 'all') => {
    return client.get(`/admin/leads?status=${status}`);
  },

  updateLead: (id, data) => {
    return client.patch(`/admin/leads/${id}`, data);
  },

  // Config
  getConfig: () => {
    return client.get('/admin/config');
  },

  updateConfig: (data) => {
    return client.put('/admin/config', data);
  },

  // Module
  getModule: () => {
    return client.get('/admin/module');
  },

  updateModule: (data) => {
    return client.put('/admin/module', data);
  },

  // Inverters
  getInverters: () => {
    return client.get('/admin/inverters');
  },

  createInverter: (data) => {
    return client.post('/admin/inverters', data);
  },

  updateInverter: (id, data) => {
    return client.patch(`/admin/inverters/${id}`, data);
  },

  deleteInverter: (id) => {
    return client.delete(`/admin/inverters/${id}`);
  },

  // Cities
  getCities: () => {
    return client.get('/admin/cities');
  },

  createCity: (data) => {
    return client.post('/admin/cities', data);
  },

  updateCity: (id, data) => {
    return client.patch(`/admin/cities/${id}`, data);
  },

  deleteCity: (id) => {
    return client.delete(`/admin/cities/${id}`);
  },
};
