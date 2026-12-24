import axios from 'axios';

/**
 * Shared Axios instance configured for future Spring Boot backend integration.
 * Base URL comes from VITE_API_BASE_URL (defaults to http://localhost:8080/api).
 *
 * NOTE: Sprint 1 operates strictly in frontend mock mode. No live requests are
 * dispatched from Member 2's dashboard or service listing views.
 */
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10_000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});
