import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../utils/colors';
import {
  formatTemperature,
  formatDate,
  formatTime,
  formatWindSpeed,
  formatHumidity,
  formatPressure,
  formatUV,
  formatChanceOfRain,
  getWeatherIcon,
  getDayName,
} from '../utils/formatters';

/**
 * Forecast detail screen component
 * Displays detailed weather information for a specific day
 */
const ForecastDetailScreen = ({ route, navigation }) => {
  const { forecast, location } = route.params || {};

  if (!forecast) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>No forecast data available</Text>
      </View>
    );
  }

  const { date, day, hour } = forecast;
  const condition = day?.condition?.text || '';

  // Weather detail item component
  const DetailItem = ({ icon, label, value, style }) => (
    <View style={[styles.detailItem, style]}>
      <MaterialCommunityIcons
        name={icon}
        size={24}
        color={colors.primary}
      />
      <View style={styles.detailContent}>
        <Text style={styles.detailLabel}>{label}</Text>
        <Text style={styles.detailValue}>{value}</Text>
      </View>
    </View>
  );

  // Hourly forecast item
  const HourlyItem = ({ hourData }) => {
    const hourTime = new Date(hourData.time);
    const isCurrentHour = hourTime.getHours() === new Date().getHours();

    return (
      <View style={[styles.hourlyItem, isCurrentHour && styles.currentHour]}>
        <Text style={styles.hourlyTime}>
          {formatTime(hourTime)}
        </Text>
        <MaterialCommunityIcons
          name={getWeatherIcon(hourData.condition?.text || '', hourData.is_day === 1)}
          size={32}
          color={colors.primary}
        />
        <Text style={styles.hourlyTemp}>
          {formatTemperature(hourData.temp_c)}
        </Text>
        <Text style={styles.hourlyChance}>
          {hourData.chance_of_rain || 0}%
        </Text>
      </View>
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.location}>
          {location?.name || 'Unknown Location'}
        </Text>
        <Text style={styles.date}>
          {getDayName(date)} • {formatDate(date)}
        </Text>
      </View>

      {/* Main Weather Card */}
      <View style={styles.mainCard}>
        <View style={styles.mainWeather}>
          <MaterialCommunityIcons
            name={getWeatherIcon(condition, true)}
            size={80}
            color={colors.primary}
          />
          <Text style={styles.mainTemp}>
            {formatTemperature(day?.avgtemp_c)}
          </Text>
          <Text style={styles.mainCondition}>{condition}</Text>
          <Text style={styles.tempRange}>
            {formatTemperature(day?.maxtemp_c)} / {formatTemperature(day?.mintemp_c)}
          </Text>
        </View>
      </View>

      {/* Weather Details Grid */}
      <View style={styles.detailsGrid}>
        <DetailItem
          icon="thermometer"
          label="Feels Like"
          value={formatTemperature(day?.avgtemp_c)}
        />
        <DetailItem
          icon="water-percent"
          label="Humidity"
          value={formatHumidity(day?.avghumidity)}
        />
        <DetailItem
          icon="weather-windy"
          label="Wind Speed"
          value={formatWindSpeed(day?.maxwind_kph)}
        />
        <DetailItem
          icon="weather-rainy"
          label="Chance of Rain"
          value={formatChanceOfRain(day?.daily_chance_of_rain)}
        />
        <DetailItem
          icon="weather-sunny"
          label="UV Index"
          value={formatUV(day?.uv)}
        />
        <DetailItem
          icon="gauge"
          label="Visibility"
          value={`${day?.avgvis_km || 0} km`}
        />
      </View>

      {/* Sunrise/Sunset */}
      {day?.sunrise && day?.sunset && (
        <View style={styles.sunSection}>
          <View style={styles.sunItem}>
            <MaterialCommunityIcons
              name="weather-sunset-up"
              size={32}
              color={colors.sunny}
            />
            <View style={styles.sunContent}>
              <Text style={styles.sunLabel}>Sunrise</Text>
              <Text style={styles.sunValue}>{day.sunrise}</Text>
            </View>
          </View>
          <View style={styles.sunItem}>
            <MaterialCommunityIcons
              name="weather-sunset-down"
              size={32}
              color={colors.sunny}
            />
            <View style={styles.sunContent}>
              <Text style={styles.sunLabel}>Sunset</Text>
              <Text style={styles.sunValue}>{day.sunset}</Text>
            </View>
          </View>
        </View>
      )}

      {/* Hourly Forecast */}
      {hour && Array.isArray(hour) && hour.length > 0 && (
        <View style={styles.hourlySection}>
          <Text style={styles.sectionTitle}>Hourly Forecast</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.hourlyList}
          >
            {hour.map((hourData, index) => (
              <HourlyItem key={hourData.time || index} hourData={hourData} />
            ))}
          </ScrollView>
        </View>
      )}

      {/* Additional Details */}
      <View style={styles.additionalSection}>
        <Text style={styles.sectionTitle}>Additional Information</Text>
        
        <View style={styles.additionalItem}>
          <Text style={styles.additionalLabel}>Average Visibility</Text>
          <Text style={styles.additionalValue}>
            {day?.avgvis_km || 0} km
          </Text>
        </View>
        
        <View style={styles.additionalItem}>
          <Text style={styles.additionalLabel}>Total Precipitation</Text>
          <Text style={styles.additionalValue}>
            {day?.totalprecip_mm || 0} mm
          </Text>
        </View>
        
        <View style={styles.additionalItem}>
          <Text style={styles.additionalLabel}>Average Cloud Coverage</Text>
          <Text style={styles.additionalValue}>
            {day?.avgvis_km || 0}%
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingBottom: 20,
  },
  header: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: colors.backgroundLight,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  location: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  date: {
    fontSize: 16,
    color: colors.textLight,
  },
  mainCard: {
    backgroundColor: colors.cardBackground,
    margin: 16,
    borderRadius: 16,
    padding: 24,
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
  mainWeather: {
    alignItems: 'center',
  },
  mainTemp: {
    fontSize: 64,
    fontWeight: '300',
    color: colors.text,
    marginTop: 12,
  },
  mainCondition: {
    fontSize: 20,
    color: colors.textLight,
    textTransform: 'capitalize',
    marginTop: 8,
  },
  tempRange: {
    fontSize: 18,
    color: colors.textLight,
    marginTop: 12,
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    marginTop: 8,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    borderRadius: 12,
    padding: 16,
    width: '48%',
    margin: '1%',
    shadowColor: colors.cardShadow,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
  detailContent: {
    marginLeft: 12,
  },
  detailLabel: {
    fontSize: 12,
    color: colors.textLight,
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  sunSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: colors.cardBackground,
    margin: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: colors.cardShadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sunItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sunContent: {
    marginLeft: 12,
  },
  sunLabel: {
    fontSize: 14,
    color: colors.textLight,
    marginBottom: 4,
  },
  sunValue: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
  },
  hourlySection: {
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginHorizontal: 16,
    marginBottom: 12,
  },
  hourlyList: {
    paddingHorizontal: 16,
  },
  hourlyItem: {
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    minWidth: 80,
    shadowColor: colors.cardShadow,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
  currentHour: {
    backgroundColor: colors.primaryLight,
  },
  hourlyTime: {
    fontSize: 12,
    color: colors.textLight,
    marginBottom: 8,
  },
  hourlyTemp: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginTop: 8,
  },
  hourlyChance: {
    fontSize: 11,
    color: colors.textLight,
    marginTop: 4,
  },
  additionalSection: {
    marginTop: 8,
    marginHorizontal: 16,
    backgroundColor: colors.cardBackground,
    borderRadius: 16,
    padding: 20,
    shadowColor: colors.cardShadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  additionalItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  additionalLabel: {
    fontSize: 14,
    color: colors.textLight,
  },
  additionalValue: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  errorText: {
    fontSize: 16,
    color: colors.error,
    textAlign: 'center',
    marginTop: 40,
  },
});

export default ForecastDetailScreen;

