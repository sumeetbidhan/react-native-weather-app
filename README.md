# React Native Weather App

A complete React Native weather application built with Expo, Redux, Thunk, and React Navigation. Features city search with autosuggest, current weather display, multi-day forecast, and detailed forecast screens.

## Features

- 🔍 **City Search with Autosuggest** - Real-time city suggestions as you type
- 🌤️ **Current Weather** - Display current weather conditions with detailed information
- 📅 **Multi-Day Forecast** - View 3-14 day weather forecasts
- 📊 **Forecast Detail Screen** - Comprehensive weather details for each day
- 💾 **Caching** - Offline support with cached weather data
- 🎨 **Modern UI** - Clean, beautiful interface with smooth animations
- ⚡ **Redux + Thunk** - State management with async action handling
- 🛡️ **Error Handling** - Comprehensive error handling for network and API errors

## Project Structure

```
mobile-weather-app/
├── src/
│   ├── api/
│   │   └── weatherApi.js          # Weather API integration
│   ├── components/
│   │   ├── AutoSuggestList.js     # City autosuggest dropdown
│   │   ├── ErrorBanner.js         # Error message display
│   │   ├── ForecastCard.js        # Forecast day card
│   │   └── WeatherCard.js         # Current weather card
│   ├── hooks/
│   │   └── useDebounce.js         # Debounce hook for search
│   ├── redux/
│   │   ├── actions/
│   │   │   └── weatherActions.js  # Redux actions
│   │   ├── reducers/
│   │   │   └── weatherReducer.js  # Redux reducer
│   │   ├── store.js               # Redux store configuration
│   │   └── types.js               # Action type constants
│   ├── screens/
│   │   ├── HomeScreen.js          # Main screen
│   │   └── ForecastDetailScreen.js # Forecast detail screen
│   └── utils/
│       ├── colors.js              # Color palette
│       └── formatters.js          # Data formatting utilities
├── App.js                         # Main app component
├── package.json
└── README.md
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

or

```bash
yarn install
```

### 2. Get WeatherAPI.com API Key

1. Sign up for a free account at [WeatherAPI.com](https://www.weatherapi.com/)
2. Get your API key from the dashboard
3. Open `src/api/weatherApi.js`
4. Replace `YOUR_API_KEY_HERE` with your actual API key:

```javascript
const API_KEY = 'your-actual-api-key-here';
```

### 3. Run the App

```bash
npm start
```

Then:
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go app on your device

## Usage

### Home Screen

1. **Search for a City**: Type in the search bar to get city suggestions
2. **Select a City**: Tap on a suggestion to load weather data
3. **View Current Weather**: Current conditions are displayed in a card
4. **View Forecast**: Scroll horizontally through the forecast cards
5. **Increase Forecast Days**: Tap the "+ Increase Days" button to see more days (up to 14)
6. **View Details**: Tap on any forecast card to see detailed information

### Forecast Detail Screen

- View comprehensive weather details for a specific day
- See hourly forecast data
- Check sunrise/sunset times
- View detailed metrics (humidity, wind, UV, pressure, etc.)

## Technologies Used

- **React Native** - Mobile app framework
- **Expo** - Development platform
- **Redux** - State management
- **Redux Thunk** - Async action handling
- **React Navigation** - Navigation library
- **Axios** - HTTP client
- **@expo/vector-icons** - Icon library

## API Integration

This app uses [WeatherAPI.com](https://www.weatherapi.com/) for weather data:

- **Autosuggest**: `/search.json` - City search suggestions
- **Current Weather**: `/current.json` - Current weather conditions
- **Forecast**: `/forecast.json` - Multi-day weather forecast

## Features in Detail

### Caching

- Weather data is cached for 30 minutes
- Offline mode automatically uses cached data
- Shows "Offline. Showing last saved data." banner when offline

### Error Handling

The app handles:
- Invalid city names
- Empty search queries
- Network errors
- API errors (400, 401, 403, 404, 500+)
- Offline scenarios

### Debouncing

Search queries are debounced by 500ms to reduce API calls and improve performance.

## Customization

### Colors

Edit `src/utils/colors.js` to customize the app's color scheme.

### Forecast Days

Default forecast days can be changed in the Redux initial state (`src/redux/reducers/weatherReducer.js`).

### Cache Expiration

Modify `CACHE_EXPIRATION` in `src/redux/actions/weatherActions.js` to change cache duration.

## License

This project is open source and available for educational purposes.

## Notes

- Make sure to replace the API key before running the app
- The app requires an internet connection for initial data fetching
- Cached data is available when offline (if previously loaded)
- Free tier of WeatherAPI.com has rate limits

