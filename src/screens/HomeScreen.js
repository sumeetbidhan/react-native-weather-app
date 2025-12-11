import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Keyboard,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useDebounce } from '../hooks/useDebounce';
import {
  fetchAutosuggest,
  fetchWeatherAndForecast,
  setSearchQuery,
  clearSuggestions,
  clearError,
  setForecastDays,
} from '../redux/actions/weatherActions';
import AutoSuggestList from '../components/AutoSuggestList';
import WeatherCard from '../components/WeatherCard';
import ForecastCard from '../components/ForecastCard';
import ErrorBanner from '../components/ErrorBanner';
import { colors } from '../utils/colors';

/**
 * Home screen component
 * Main screen with search, current weather, and forecast
 */
const HomeScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const {
    searchQuery,
    suggestions,
    currentWeather,
    forecast,
    days,
    loading,
    loadingSuggestions,
    error,
    isOffline,
  } = useSelector((state) => state.weather);

  const [showSuggestions, setShowSuggestions] = useState(false);
  const debouncedQuery = useDebounce(searchQuery, 500);
  const searchInputRef = useRef(null);

  // Handle debounced search query
  useEffect(() => {
    if (debouncedQuery && debouncedQuery.trim().length > 0) {
      dispatch(fetchAutosuggest(debouncedQuery));
      setShowSuggestions(true);
    } else {
      dispatch(clearSuggestions());
      setShowSuggestions(false);
    }
  }, [debouncedQuery, dispatch]);

  // Handle city selection
  const handleCitySelect = (city) => {
    const cityName = `${city.name}, ${city.country}`;
    dispatch(setSearchQuery(cityName));
    dispatch(clearSuggestions());
    setShowSuggestions(false);
    Keyboard.dismiss();
    
    // Fetch weather and forecast for selected city
    dispatch(fetchWeatherAndForecast(cityName, days));
  };

  // Handle search input change
  const handleSearchChange = (text) => {
    dispatch(setSearchQuery(text));
    if (text.trim().length > 0) {
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
      dispatch(clearSuggestions());
    }
  };

  // Handle increase forecast days
  const handleIncreaseDays = () => {
    const newDays = Math.min(days + 1, 14);
    dispatch(setForecastDays(newDays));
    
    if (currentWeather?.location?.name) {
      dispatch(fetchWeatherAndForecast(currentWeather.location.name, newDays));
    }
  };

  // Handle forecast card press
  const handleForecastPress = (forecastItem) => {
    navigation.navigate('ForecastDetail', {
      forecast: forecastItem,
      location: currentWeather?.location,
    });
  };

  // Handle error dismiss
  const handleErrorDismiss = () => {
    dispatch(clearError());
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Weather App</Text>
          {isOffline && (
            <View style={styles.offlineBanner}>
              <MaterialCommunityIcons
                name="wifi-off"
                size={16}
                color={colors.warning}
              />
              <Text style={styles.offlineText}>
                Offline. Showing last saved data.
              </Text>
            </View>
          )}
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <MaterialCommunityIcons
              name="magnify"
              size={24}
              color={colors.textLight}
              style={styles.searchIcon}
            />
            <TextInput
              ref={searchInputRef}
              style={styles.searchInput}
              placeholder="Search for a city..."
              placeholderTextColor={colors.textLight}
              value={searchQuery}
              onChangeText={handleSearchChange}
              onFocus={() => {
                if (suggestions.length > 0) {
                  setShowSuggestions(true);
                }
              }}
            />
            {loadingSuggestions && (
              <ActivityIndicator
                size="small"
                color={colors.primary}
                style={styles.loadingIndicator}
              />
            )}
          </View>

          {/* Autosuggest List */}
          <AutoSuggestList
            suggestions={suggestions}
            onSelect={handleCitySelect}
            visible={showSuggestions && suggestions.length > 0}
            loading={loadingSuggestions}
          />
        </View>

        {/* Error Banner */}
        <ErrorBanner error={error} onDismiss={handleErrorDismiss} />

        {/* Loading State */}
        {loading && !currentWeather && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={styles.loadingText}>Loading weather data...</Text>
          </View>
        )}

        {/* Current Weather Card */}
        {currentWeather && (
          <WeatherCard
            weather={currentWeather}
            style={styles.weatherCard}
          />
        )}

        {/* Forecast Section */}
        {forecast.length > 0 && (
          <View style={styles.forecastSection}>
            <View style={styles.forecastHeader}>
              <Text style={styles.forecastTitle}>
                {days}-Day Forecast
              </Text>
              {days < 14 && (
                <TouchableOpacity
                  style={styles.increaseButton}
                  onPress={handleIncreaseDays}
                >
                  <Text style={styles.increaseButtonText}>
                    + Increase Days
                  </Text>
                </TouchableOpacity>
              )}
            </View>

            <FlatList
              data={forecast}
              renderItem={({ item }) => (
                <ForecastCard
                  forecast={item}
                  onPress={() => handleForecastPress(item)}
                />
              )}
              keyExtractor={(item) => item.date}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.forecastList}
            />
          </View>
        )}

        {/* Empty State */}
        {!loading && !currentWeather && !error && (
          <View style={styles.emptyState}>
            <MaterialCommunityIcons
              name="weather-cloudy"
              size={64}
              color={colors.textLight}
            />
            <Text style={styles.emptyStateText}>
              Search for a city to see weather information
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    padding: 16,
    paddingTop: 60,
    backgroundColor: colors.backgroundLight,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  offlineBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF3CD',
    padding: 8,
    borderRadius: 6,
    marginTop: 8,
  },
  offlineText: {
    fontSize: 12,
    color: colors.warning,
    marginLeft: 6,
  },
  searchContainer: {
    position: 'relative',
    zIndex: 100,
    margin: 16,
    marginBottom: 8,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundLight,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowColor: colors.cardShadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
  },
  loadingIndicator: {
    marginLeft: 8,
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: colors.textLight,
  },
  weatherCard: {
    marginTop: 8,
  },
  forecastSection: {
    marginTop: 8,
  },
  forecastHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  forecastTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  increaseButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  increaseButtonText: {
    color: colors.textWhite,
    fontSize: 14,
    fontWeight: '600',
  },
  forecastList: {
    paddingHorizontal: 16,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    marginTop: 60,
  },
  emptyStateText: {
    fontSize: 16,
    color: colors.textLight,
    marginTop: 16,
    textAlign: 'center',
  },
});

export default HomeScreen;

