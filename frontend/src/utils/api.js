import axios from 'axios';

// Base URL for all API calls and asset URLs
export const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');

export function withRetry(fn, { retries = 2, delayMs = 500 } = {}) {
  return async (...args) => {
    let attempt = 0;
    let lastErr;
    while (attempt <= retries) {
      try {
        return await fn(...args);
      } catch (err) {
        lastErr = err;
        if (attempt === retries) break;
        await new Promise((r) => setTimeout(r, delayMs * Math.pow(2, attempt)));
        attempt += 1;
      }
    }
    throw lastErr;
  };
}

// Helper to build full API URLs when using fetch
export function buildApiUrl(path = '') {
  if (!API_BASE_URL) return path;
  if (!path) return API_BASE_URL;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE_URL}${normalizedPath}`;
}

// Helper to build full asset URLs (for images, profile pictures, etc.)
export function buildAssetUrl(rawPath) {
  if (!rawPath) return rawPath;

  const cleaned = String(rawPath).replace(/\\\\/g, '/').replace(/\\/g, '/');

  // Already an absolute URL (e.g., Cloudinary)
  if (/^https?:\/\//i.test(cleaned)) return cleaned;

  const withoutLeadingSlash = cleaned.replace(/^\/+/, '');
  if (!API_BASE_URL) return `/${withoutLeadingSlash}`;

  return `${API_BASE_URL}/${withoutLeadingSlash}`;
}

// Shared axios instance configured with the API base URL
export const api = axios.create({
  baseURL: API_BASE_URL || '/',
  timeout: 15000
});

api.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error('API error:', {
      url: err.config?.url,
      status: err.response?.status,
      data: err.response?.data
    });
    return Promise.reject(err);
  }
);

