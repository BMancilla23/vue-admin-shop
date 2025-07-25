import axios from 'axios';

const tesloApi = axios.create({
  baseURL: import.meta.env.VITE_TESLO_API_URL || 'http://localhost:5000/api',
});

console.log('Environment', import.meta.env);

// Un interceptor es una función que se ejecuta antes de que la petición sea enviada
// o después de que la respuesta sea recibida.
tesloApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }

  return config;
});

export { tesloApi };
