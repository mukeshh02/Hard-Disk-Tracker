// API Configuration for different environments
export const API_CONFIG = {
  // Development
  DEVELOPMENT: {
    BASE_URL: 'http://localhost:5000',
    TIMEOUT: 10000,
    RETRY: 3,
  },
  // Production - Update this with your actual backend URL
  PRODUCTION: {
    BASE_URL: 'https://your-backend-domain.com', // UPDATE THIS
    TIMEOUT: 15000,
    RETRY: 3,
  },
};

// Get the appropriate API configuration based on environment
export const getApiConfig = () => {
  if (process.env.NODE_ENV === 'production') {
    return API_CONFIG.PRODUCTION;
  }
  return API_CONFIG.DEVELOPMENT;
};

// Get the current API URL
export const getApiUrl = (endpoint: string = '') => {
  const config = getApiConfig();
  return `${config.BASE_URL}${endpoint}`;
};

// Current API configuration
export const CURRENT_API_URL = getApiConfig().BASE_URL;
export const API_TIMEOUT = getApiConfig().TIMEOUT;
export const API_RETRY = getApiConfig().RETRY;
