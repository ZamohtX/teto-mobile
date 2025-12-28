import axios from 'axios';

// Pega a URL do .env ou usa localhost como fallback
const url = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: url,
});

export default api;