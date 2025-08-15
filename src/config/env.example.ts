// Environment Configuration Example
// Copy this file and rename it to env.ts, then update the values as needed

export const ENV_CONFIG = {
  // API Configuration
  API_URL: 'http://localhost:5000/api',
  
  // Environment
  NODE_ENV: 'development',
  
  // Optional: Custom port for development
  PORT: 3000,
  
  // Feature flags
  FEATURES: {
    ENABLE_HISTORY: true,
    ENABLE_NOTIFICATIONS: false,
    ENABLE_ANALYTICS: false,
  },
};

// Usage:
// import { ENV_CONFIG } from './config/env';
// const apiUrl = ENV_CONFIG.API_URL;
