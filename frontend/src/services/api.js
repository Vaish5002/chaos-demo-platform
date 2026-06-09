import axios from 'axios';

const API_BASE_URL = 'https://chaos-demo-platform.onrender.com';

// For local development, use:
// const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Chaos Injection APIs
export const injectDbTimeout = () => api.post('/inject/db-timeout');
export const injectMemoryLeak = () => api.post('/inject/memory-leak');
export const injectCpuSpike = () => api.post('/inject/cpu-spike');
export const injectMissingEnv = () => api.post('/inject/missing-env');
export const injectGatewayFailure = () => api.post('/inject/gateway-failure');
export const injectNullPointer = () => api.post('/inject/null-pointer');
export const injectSlowResponse = () => api.post('/inject/slow-response');

// Status and Logs APIs
export const getStatus = () => api.get('/status');
export const getLogs = (limit = 50) => api.get(`/logs?limit=${limit}`);
export const getFailures = () => api.get('/failures');
export const getHealth = () => api.get('/health');

export default api;
