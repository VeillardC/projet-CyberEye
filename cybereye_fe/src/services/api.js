//configure l'instance Axios utilisée pour toutes les requêtes API de Cybereye


import axios from 'axios';

//configuration de l'instance axios avec l'url de base
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
});

//intercepteur pour injecter automatiquement le jeton jwt dans les requêtes
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers['x-auth-token'] = token;
  }
  return config;
});

export default api;