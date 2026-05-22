import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

api.interceptors.request.use((config) => {
  const key = localStorage.getItem('openai_api_key');
  if (key) config.headers['x-openai-key'] = key;
  return config;
});

export const runAudit = (data) => api.post('/audit', data).then((r) => r.data);
export const getAudits = () => api.get('/audits').then((r) => r.data);
export const getAudit = (id) => api.get(`/audits/${id}`).then((r) => r.data);
