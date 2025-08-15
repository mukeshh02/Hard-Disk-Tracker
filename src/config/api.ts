// API Configuration
export const API_CONFIG = {
  // Base URL for the backend API
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  
  // Timeout for API requests (in milliseconds)
  TIMEOUT: 10000,
  
  // Retry configuration
  RETRY: {
    attempts: 3,
    delay: 1000,
  },
  
  // Health check interval (in milliseconds)
  HEALTH_CHECK_INTERVAL: 30000,
};

// Environment-specific configurations
export const getApiUrl = () => {
  if (process.env.NODE_ENV === 'production') {
    return process.env.REACT_APP_API_URL || 'https://your-production-api.com/api';
  }
  return API_CONFIG.BASE_URL;
};

// Export the current API URL
export const CURRENT_API_URL = getApiUrl();
