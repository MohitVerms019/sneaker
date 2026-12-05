import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 20000,
  headers: { 'Content-Type': 'application/json' },
});

const unwrap = (response) => response.data.data;

export const errorMessage = (error, fallback = 'Something went wrong. Please try again.') => {
  if (axios.isAxiosError(error)) {
    if (error.code === 'ECONNABORTED') return 'The request timed out. Please try again.';
    if (!error.response) return 'Cannot reach the studio API. Is the server running?';
    return error.response.data?.message || fallback;
  }
  return error?.message || fallback;
};

export const getSneakers = () => api.get('/sneakers').then(unwrap);
export const getSneaker = (idOrSlug) => api.get(`/sneakers/${idOrSlug}`).then(unwrap);

export const getDesigns = () => api.get('/designs').then(unwrap);
export const getDesign = (id) => api.get(`/designs/${id}`).then(unwrap);
export const createDesign = (payload) => api.post('/designs', payload).then(unwrap);
export const updateDesign = (id, payload) => api.put(`/designs/${id}`, payload).then(unwrap);
export const deleteDesign = (id) => api.delete(`/designs/${id}`).then(unwrap);

export const healthCheck = () => api.get('/health').then(unwrap);

export default api;
