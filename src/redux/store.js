import { createStore, applyMiddleware, combineReducers } from 'redux';
import { thunk } from 'redux-thunk';
import weatherReducer from './reducers/weatherReducer';

// Combine all reducers
const rootReducer = combineReducers({
  weather: weatherReducer,
});

// Create Redux store with Thunk middleware
const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;

