import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../utils/colors';
import {
  formatTemperature,
  getDayName,
  getWeatherIcon,
} from '../utils/formatters';

/**
 * Forecast card component
 * Displays forecast for a single day
 */
const ForecastCard = ({ forecast, onPress, style }) => {
  if (!forecast) return null;

  const { date, day } = forecast;
  const condition = day?.condition?.text || '';
  const isDay = true; // Forecast is always shown as day

  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={styles.day}>{getDayName(date)}</Text>
      <Text style={styles.date}>{new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</Text>
      
      <View style={styles.iconContainer}>
        <MaterialCommunityIcons
          name={getWeatherIcon(condition, isDay)}
          size={48}
          color={colors.primary}
        />
      </View>

      <View style={styles.temperatureContainer}>
        <Text style={styles.maxTemp}>
          {formatTemperature(day?.maxtemp_c)}
        </Text>
        <Text style={styles.minTemp}>
          {formatTemperature(day?.mintemp_c)}
        </Text>
      </View>

      <Text style={styles.condition} numberOfLines={1}>
        {condition}
      </Text>

      <View style={styles.details}>
        <View style={styles.detailItem}>
          <MaterialCommunityIcons
            name="water-percent"
            size={14}
            color={colors.textLight}
          />
          <Text style={styles.detailText}>{day?.avghumidity || 0}%</Text>
        </View>
        <View style={styles.detailItem}>
          <MaterialCommunityIcons
            name="weather-rainy"
            size={14}
            color={colors.textLight}
          />
          <Text style={styles.detailText}>
            {day?.daily_chance_of_rain || 0}%
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.cardBackground,
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    width: 140,
    alignItems: 'center',
    shadowColor: colors.cardShadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  day: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  date: {
    fontSize: 12,
    color: colors.textLight,
    marginBottom: 12,
  },
  iconContainer: {
    marginVertical: 12,
  },
  temperatureContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  maxTemp: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
    marginRight: 8,
  },
  minTemp: {
    fontSize: 16,
    color: colors.textLight,
  },
  condition: {
    fontSize: 12,
    color: colors.textLight,
    textTransform: 'capitalize',
    textAlign: 'center',
    marginBottom: 12,
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    fontSize: 11,
    color: colors.textLight,
    marginLeft: 4,
  },
});

export default ForecastCard;

