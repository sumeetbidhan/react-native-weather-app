/**
 * Format temperature
 * @param {number} temp - Temperature in Celsius
 * @param {string} unit - Temperature unit (C or F)
 * @returns {string} - Formatted temperature string
 */
export const formatTemperature = (temp, unit = 'C') => {
  if (temp === null || temp === undefined) return '--°';
  
  const rounded = Math.round(temp);
  return `${rounded}°${unit}`;
};

/**
 * Format date to readable string
 * @param {string|Date} date - Date string or Date object
 * @param {boolean} includeTime - Whether to include time
 * @returns {string} - Formatted date string
 */
export const formatDate = (date, includeTime = false) => {
  if (!date) return '';
  
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const options = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };
  
  if (includeTime) {
    options.hour = '2-digit';
    options.minute = '2-digit';
  }
  
  return dateObj.toLocaleDateString('en-US', options);
};

/**
 * Format time
 * @param {string|Date} date - Date string or Date object
 * @returns {string} - Formatted time string (HH:MM)
 */
export const formatTime = (date) => {
  if (!date) return '';
  
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

/**
 * Format wind speed
 * @param {number} speed - Wind speed in km/h
 * @param {string} unit - Unit to display
 * @returns {string} - Formatted wind speed
 */
export const formatWindSpeed = (speed, unit = 'km/h') => {
  if (speed === null || speed === undefined) return '--';
  return `${Math.round(speed)} ${unit}`;
};

/**
 * Format humidity
 * @param {number} humidity - Humidity percentage
 * @returns {string} - Formatted humidity
 */
export const formatHumidity = (humidity) => {
  if (humidity === null || humidity === undefined) return '--';
  return `${Math.round(humidity)}%`;
};

/**
 * Format pressure
 * @param {number} pressure - Pressure in mb
 * @returns {string} - Formatted pressure
 */
export const formatPressure = (pressure) => {
  if (pressure === null || pressure === undefined) return '--';
  return `${Math.round(pressure)} mb`;
};

/**
 * Format UV index
 * @param {number} uv - UV index
 * @returns {string} - Formatted UV index with level
 */
export const formatUV = (uv) => {
  if (uv === null || uv === undefined) return '--';
  
  const rounded = Math.round(uv);
  let level = 'Low';
  
  if (rounded >= 11) level = 'Extreme';
  else if (rounded >= 8) level = 'Very High';
  else if (rounded >= 6) level = 'High';
  else if (rounded >= 3) level = 'Moderate';
  
  return `${rounded} (${level})`;
};

/**
 * Format chance of rain
 * @param {number} chance - Chance of rain percentage
 * @returns {string} - Formatted chance of rain
 */
export const formatChanceOfRain = (chance) => {
  if (chance === null || chance === undefined) return '--';
  return `${Math.round(chance)}%`;
};

/**
 * Get weather condition icon name
 * @param {string} condition - Weather condition text
 * @param {boolean} isDay - Whether it's day time
 * @returns {string} - Icon name for @expo/vector-icons
 */
export const getWeatherIcon = (condition, isDay = true) => {
  if (!condition) return 'weather-sunny';
  
  const conditionLower = condition.toLowerCase();
  
  // Map weather conditions to MaterialCommunityIcons
  if (conditionLower.includes('sun') || conditionLower.includes('clear')) {
    return 'weather-sunny';
  } else if (conditionLower.includes('cloud')) {
    if (conditionLower.includes('partly')) {
      return isDay ? 'weather-partly-cloudy' : 'weather-night-partly-cloudy';
    }
    return 'weather-cloudy';
  } else if (conditionLower.includes('rain')) {
    if (conditionLower.includes('heavy')) {
      return 'weather-pouring';
    }
    return 'weather-rainy';
  } else if (conditionLower.includes('storm') || conditionLower.includes('thunder')) {
    return 'weather-lightning-rainy';
  } else if (conditionLower.includes('snow')) {
    return 'weather-snowy';
  } else if (conditionLower.includes('fog') || conditionLower.includes('mist')) {
    return 'weather-fog';
  } else if (conditionLower.includes('wind')) {
    return 'weather-windy';
  }
  
  return 'weather-sunny';
};

/**
 * Get day name from date
 * @param {string|Date} date - Date string or Date object
 * @returns {string} - Day name (e.g., "Monday")
 */
export const getDayName = (date) => {
  if (!date) return '';
  
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  if (dateObj.toDateString() === today.toDateString()) {
    return 'Today';
  } else if (dateObj.toDateString() === tomorrow.toDateString()) {
    return 'Tomorrow';
  } else {
    return dateObj.toLocaleDateString('en-US', { weekday: 'long' });
  }
};

