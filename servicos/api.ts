import axios from 'axios';

const api = axios.create({
  baseURL: 'https://treinamentoapi.codejr.com.br/api',
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

export default api;