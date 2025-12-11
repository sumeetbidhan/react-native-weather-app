import React from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../utils/colors';
import { formatTemperature, formatDate, getWeatherIcon } from '../utils/formatters';

/**
 * Weather card component
 * Displays current weather information
 */
const WeatherCard = ({ weather, style }) => {
  if (!weather) return null;

  const { current, location } = weather;
  const condition = current?.condition?.text || '';
  const isDay = current?.is_day === 1;

  return (
    <Animated.View style={[styles.container, style]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.location}>{location?.name || 'Unknown'}</Text>
          <Text style={styles.date}>{formatDate(location?.localtime || new Date())}</Text>
        </View>
        <MaterialCommunityIcons
          name={getWeatherIcon(condition, isDay)}
          size={64}
          color={colors.primary}
        />
      </View>

      <View style={styles.temperatureContainer}>
        <Text style={styles.temperature}>
          {formatTemperature(current?.temp_c)}
        </Text>
        <Text style={styles.condition}>{condition}</Text>
      </View>

      <View style={styles.details}>
        <View style={styles.detailItem}>
          <MaterialCommunityIcons
            name="thermometer"
            size={20}
            color={colors.textLight}
          />
          <Text style={styles.detailText}>
            Feels like {formatTemperature(current?.feelslike_c)}
          </Text>
        </View>
        <View style={styles.detailItem}>
          <MaterialCommunityIcons
            name="water-percent"
            size={20}
            color={colors.textLight}
          />
          <Text style={styles.detailText}>
            {current?.humidity || 0}%
          </Text>
        </View>
        <View style={styles.detailItem}>
          <MaterialCommunityIcons
            name="weather-windy"
            size={20}
            color={colors.textLight}
          />
          <Text style={styles.detailText}>
            {current?.wind_kph || 0} km/h
          </Text>
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.cardBackground,
    borderRadius: 16,
    padding: 20,
    margin: 16,
    shadowColor: colors.cardShadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  location: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  date: {
    fontSize: 14,
    color: colors.textLight,
  },
  temperatureContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  temperature: {
    fontSize: 72,
    fontWeight: '300',
    color: colors.text,
    marginBottom: 8,
  },
  condition: {
    fontSize: 18,
    color: colors.textLight,
    textTransform: 'capitalize',
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    fontSize: 14,
    color: colors.textLight,
    marginLeft: 6,
  },
});

export default WeatherCard;

