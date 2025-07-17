import axios from 'axios';

const tesloApi = axios.create({
  baseURL: import.meta.env.VITE_TESLO_API_URL || 'http://localhost:5000/api',
});

console.log('Environment', import.meta.env);

export { tesloApi };
