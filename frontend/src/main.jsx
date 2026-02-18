import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import 'leaflet/dist/leaflet.css';
import App from './App.jsx';
import ThemeProvider from './components/ThemeProvider.jsx';
import { GoogleOAuthProvider } from '@react-oauth/google';
import axios from 'axios';
import { API_BASE_URL } from './utils/api.js';

// Configure axios early in app lifecycle using VITE_API_URL
axios.defaults.baseURL = API_BASE_URL || '/';
axios.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';

createRoot(document.getElementById('root')).render(
  // StrictMode disabled temporarily due to Leaflet map compatibility issue
  // StrictMode causes double-rendering which breaks Leaflet's map initialization
  <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </GoogleOAuthProvider>,
);
