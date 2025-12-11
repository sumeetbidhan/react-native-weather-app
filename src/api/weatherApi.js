import axios from 'axios';

// Base URL for WeatherAPI.com
const BASE_URL = 'https://api.weatherapi.com/v1';

// API Key placeholder - Replace with your actual API key
const API_KEY = 'YOUR_API_KEY_HERE';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  params: {
    key: API_KEY,
  },
});

/**
 * Error handling wrapper for API calls
 * @param {Function} apiCall - The API function to execute
 * @returns {Promise} - Resolved data or rejected error
 */
const handleApiError = async (apiCall) => {
  try {
    const response = await apiCall();
    return response.data;
  } catch (error) {
    if (error.response) {
      // Server responded with error status
      const status = error.response.status;
      const message = error.response.data?.error?.message || 'An error occurred';
      
      if (status === 400) {
        throw new Error(`Invalid request: ${message}`);
      } else if (status === 401) {
        throw new Error('Invalid API key. Please check your API key.');
      } else if (status === 403) {
        throw new Error('API access forbidden. Please check your subscription.');
      } else if (status === 404) {
        throw new Error('City not found. Please try another search.');
      } else if (status >= 500) {
        throw new Error('Weather service is temporarily unavailable. Please try again later.');
      } else {
        throw new Error(message);
      }
    } else if (error.request) {
      // Request made but no response received
      throw new Error('Network error. Please check your internet connection.');
    } else {
      // Error in request setup
      throw new Error('An unexpected error occurred. Please try again.');
    }
  }
};

/**
 * Search for cities with autosuggest
 * @param {string} query - Search query string
 * @returns {Promise<Array>} - Array of city suggestions
 */
export const searchCities = async (query) => {
  if (!query || query.trim().length === 0) {
    return [];
  }

  return handleApiError(() =>
    apiClient.get('/search.json', {
      params: {
        q: query.trim(),
      },
    })
  );
};

/**
 * Get current weather for a city
 * @param {string} city - City name or coordinates
 * @returns {Promise<Object>} - Current weather data
 */
export const getCurrentWeather = async (city) => {
  if (!city || city.trim().length === 0) {
    throw new Error('City name is required');
  }

  return handleApiError(() =>
    apiClient.get('/current.json', {
      params: {
        q: city.trim(),
        aqi: 'yes',
      },
    })
  );
};

/**
 * Get weather forecast for a city
 * @param {string} city - City name or coordinates
 * @param {number} days - Number of forecast days (1-14)
 * @returns {Promise<Object>} - Forecast data
 */
export const getWeatherForecast = async (city, days = 3) => {
  if (!city || city.trim().length === 0) {
    throw new Error('City name is required');
  }

  const forecastDays = Math.min(Math.max(1, days), 14); // Clamp between 1-14

  return handleApiError(() =>
    apiClient.get('/forecast.json', {
      params: {
        q: city.trim(),
        days: forecastDays,
        aqi: 'yes',
        alerts: 'yes',
      },
    })
  );
};

