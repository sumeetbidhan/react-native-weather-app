import { WEATHER_TYPES } from '../types';

// Initial state
const initialState = {
  searchQuery: '',
  suggestions: [],
  currentWeather: null,
  forecast: [],
  days: 3,
  loading: false,
  loadingSuggestions: false,
  error: null,
  cached: {},
  isOffline: false,
  selectedCity: null,
};

/**
 * Weather reducer
 * Handles all weather-related state updates
 */
const weatherReducer = (state = initialState, action) => {
  switch (action.type) {
    // Autosuggest actions
    case WEATHER_TYPES.FETCH_AUTOSUGGEST_START:
      return {
        ...state,
        loadingSuggestions: true,
        error: null,
      };

    case WEATHER_TYPES.FETCH_AUTOSUGGEST_SUCCESS:
      return {
        ...state,
        suggestions: action.payload,
        loadingSuggestions: false,
        error: null,
      };

    case WEATHER_TYPES.FETCH_AUTOSUGGEST_FAILURE:
      return {
        ...state,
        suggestions: [],
        loadingSuggestions: false,
        error: action.payload,
      };

    case WEATHER_TYPES.CLEAR_SUGGESTIONS:
      return {
        ...state,
        suggestions: [],
      };

    // Current weather actions
    case WEATHER_TYPES.FETCH_WEATHER_START:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case WEATHER_TYPES.FETCH_WEATHER_SUCCESS:
      return {
        ...state,
        currentWeather: action.payload,
        loading: false,
        error: null,
        selectedCity: action.payload.location?.name || state.selectedCity,
        // Cache the weather data
        cached: {
          ...state.cached,
          [action.payload.location?.name || 'current']: {
            current: action.payload,
            timestamp: Date.now(),
          },
        },
      };

    case WEATHER_TYPES.FETCH_WEATHER_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    // Forecast actions
    case WEATHER_TYPES.FETCH_FORECAST_START:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case WEATHER_TYPES.FETCH_FORECAST_SUCCESS:
      const cityName = action.payload.location?.name || state.selectedCity || 'current';
      return {
        ...state,
        forecast: action.payload.forecast?.forecastday || [],
        days: action.payload.forecast?.forecastday?.length || state.days,
        loading: false,
        error: null,
        selectedCity: cityName,
        // Cache the forecast data
        cached: {
          ...state.cached,
          [cityName]: {
            ...state.cached[cityName],
            forecast: action.payload.forecast?.forecastday || [],
            timestamp: Date.now(),
          },
        },
      };

    case WEATHER_TYPES.FETCH_FORECAST_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    // UI actions
    case WEATHER_TYPES.SET_SEARCH_QUERY:
      return {
        ...state,
        searchQuery: action.payload,
      };

    case WEATHER_TYPES.SET_FORECAST_DAYS:
      return {
        ...state,
        days: action.payload,
      };

    case WEATHER_TYPES.CLEAR_ERROR:
      return {
        ...state,
        error: null,
      };

    case WEATHER_TYPES.SET_OFFLINE_MODE:
      return {
        ...state,
        isOffline: action.payload,
      };

    default:
      return state;
  }
};

export default weatherReducer;

