import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
});

export async function generateContent(payload) {
  const { data } = await api.post('/generate', payload);
  return data;
}
