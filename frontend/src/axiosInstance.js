import axios from 'axios';

// Set base URL with a fallback for development
const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL,
  withCredentials: true, // Send cookies with requests for authentication
  headers: {
    'Content-Type': 'application/json', // Default to JSON for most requests
  },
});

// Interceptor to handle token refresh on 401 errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Check if error is 401, not a retry, and not a refresh request
    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url.includes('/api/refresh')
    ) {
      originalRequest._retry = true;
      try {
        await api.post('/api/refresh', {}, { withCredentials: true });
        console.log('Token refreshed successfully');
        return api(originalRequest); // Retry the original request
      } catch (refreshError) {
        console.error('Token refresh failed:', refreshError);
        // Redirect to login on refresh failure
        if (window.location.pathname !== '/login') {
          window.location.href = '/login';
        }
        return Promise.reject(refreshError);
      }
    }

    // Log other errors for debugging
    console.error('API request failed:', {
      url: error.config?.url,
      status: error.response?.status,
      message: error.response?.data?.message || error.message,
    });
    return Promise.reject(error);
  }
);

export default api;