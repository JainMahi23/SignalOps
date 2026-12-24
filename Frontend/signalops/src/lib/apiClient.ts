import axios from 'axios';

/**
 * Centralized Axios client configured for future Spring Boot backend integration.
 * In Sprint 1 (frontend-only), service calls are handled by the mock service layer
 * and no real network requests are issued from this client.
 */
export const API_BASE_URL: string =
  import.meta.env.VITE_API_BASE_URL?.trim() || 'http://localhost:8080/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    // Future Sprint: attach auth bearer token here when authentication is wired.
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Future Sprint: normalize Spring Boot ProblemDetail / ApiError responses here.
    return Promise.reject(error);
  }
);
