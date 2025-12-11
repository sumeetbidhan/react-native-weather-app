import {
  searchCities,
  getCurrentWeather,
  getWeatherForecast,
} from '../../api/weatherApi';
import { WEATHER_TYPES } from '../types';

// Cache expiration time (30 minutes)
const CACHE_EXPIRATION = 30 * 60 * 1000;

/**
 * Check if cached data is still valid
 * @param {number} timestamp - Cache timestamp
 * @returns {boolean} - True if cache is valid
 */
const isCacheValid = (timestamp) => {
  return Date.now() - timestamp < CACHE_EXPIRATION;
};

/**
 * Fetch autosuggest cities
 * @param {string} query - Search query
 */
export const fetchAutosuggest = (query) => {
  return async (dispatch, getState) => {
    // Clear suggestions if query is empty
    if (!query || query.trim().length === 0) {
      dispatch({ type: WEATHER_TYPES.CLEAR_SUGGESTIONS });
      return;
    }

    dispatch({ type: WEATHER_TYPES.FETCH_AUTOSUGGEST_START });

    try {
      const suggestions = await searchCities(query);
      dispatch({
        type: WEATHER_TYPES.FETCH_AUTOSUGGEST_SUCCESS,
        payload: suggestions || [],
      });
    } catch (error) {
      dispatch({
        type: WEATHER_TYPES.FETCH_AUTOSUGGEST_FAILURE,
        payload: error.message || 'Failed to fetch suggestions',
      });
    }
  };
};

/**
 * Fetch current weather for a city
 * @param {string} city - City name
 * @param {boolean} useCache - Whether to use cached data if available
 */
export const fetchWeather = (city, useCache = true) => {
  return async (dispatch, getState) => {
    const state = getState();
    const cached = state.weather.cached[city];

    // Check cache first
    if (useCache && cached?.current && isCacheValid(cached.timestamp)) {
      dispatch({
        type: WEATHER_TYPES.FETCH_WEATHER_SUCCESS,
        payload: cached.current,
      });
      return;
    }

    dispatch({ type: WEATHER_TYPES.FETCH_WEATHER_START });

    try {
      const weatherData = await getCurrentWeather(city);
      dispatch({
        type: WEATHER_TYPES.FETCH_WEATHER_SUCCESS,
        payload: weatherData,
      });
      dispatch({ type: WEATHER_TYPES.SET_OFFLINE_MODE, payload: false });
    } catch (error) {
      // If offline and cache exists, use cached data
      if (useCache && cached?.current) {
        dispatch({
          type: WEATHER_TYPES.FETCH_WEATHER_SUCCESS,
          payload: cached.current,
        });
        dispatch({ type: WEATHER_TYPES.SET_OFFLINE_MODE, payload: true });
      } else {
        dispatch({
          type: WEATHER_TYPES.FETCH_WEATHER_FAILURE,
          payload: error.message || 'Failed to fetch weather',
        });
      }
    }
  };
};

/**
 * Fetch weather forecast for a city
 * @param {string} city - City name
 * @param {number} days - Number of forecast days
 * @param {boolean} useCache - Whether to use cached data if available
 */
export const fetchForecast = (city, days = 3, useCache = true) => {
  return async (dispatch, getState) => {
    const state = getState();
    const cached = state.weather.cached[city];

    // Check cache first
    if (
      useCache &&
      cached?.forecast &&
      cached.forecast.length >= days &&
      isCacheValid(cached.timestamp)
    ) {
      dispatch({
        type: WEATHER_TYPES.FETCH_FORECAST_SUCCESS,
        payload: {
          location: { name: city },
          forecast: { forecastday: cached.forecast.slice(0, days) },
        },
      });
      return;
    }

    dispatch({ type: WEATHER_TYPES.FETCH_FORECAST_START });

    try {
      const forecastData = await getWeatherForecast(city, days);
      dispatch({
        type: WEATHER_TYPES.FETCH_FORECAST_SUCCESS,
        payload: forecastData,
      });
      dispatch({ type: WEATHER_TYPES.SET_OFFLINE_MODE, payload: false });
    } catch (error) {
      // If offline and cache exists, use cached data
      if (useCache && cached?.forecast && cached.forecast.length >= days) {
        dispatch({
          type: WEATHER_TYPES.FETCH_FORECAST_SUCCESS,
          payload: {
            location: { name: city },
            forecast: { forecastday: cached.forecast.slice(0, days) },
          },
        });
        dispatch({ type: WEATHER_TYPES.SET_OFFLINE_MODE, payload: true });
      } else {
        dispatch({
          type: WEATHER_TYPES.FETCH_FORECAST_FAILURE,
          payload: error.message || 'Failed to fetch forecast',
        });
      }
    }
  };
};

/**
 * Fetch both current weather and forecast
 * @param {string} city - City name
 * @param {number} days - Number of forecast days
 */
export const fetchWeatherAndForecast = (city, days = 3) => {
  return async (dispatch) => {
    await Promise.all([
      dispatch(fetchWeather(city)),
      dispatch(fetchForecast(city, days)),
    ]);
  };
};

/**
 * Clear error message
 */
export const clearError = () => {
  return {
    type: WEATHER_TYPES.CLEAR_ERROR,
  };
};

/**
 * Set search query
 * @param {string} query - Search query
 */
export const setSearchQuery = (query) => {
  return {
    type: WEATHER_TYPES.SET_SEARCH_QUERY,
    payload: query,
  };
};

/**
 * Set forecast days
 * @param {number} days - Number of days
 */
export const setForecastDays = (days) => {
  return {
    type: WEATHER_TYPES.SET_FORECAST_DAYS,
    payload: Math.min(Math.max(1, days), 14),
  };
};

/**
 * Clear suggestions
 */
export const clearSuggestions = () => {
  return {
    type: WEATHER_TYPES.CLEAR_SUGGESTIONS,
  };
};

