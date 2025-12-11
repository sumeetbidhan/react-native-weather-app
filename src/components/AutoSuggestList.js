import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../utils/colors';

/**
 * Autosuggest list component
 * Displays city suggestions in a dropdown list
 */
const AutoSuggestList = ({ suggestions, onSelect, visible, loading }) => {
  if (!visible || suggestions.length === 0) {
    return null;
  }

  const renderItem = ({ item }) => {
    const cityName = `${item.name}${item.region ? `, ${item.region}` : ''}, ${item.country}`;

    return (
      <TouchableOpacity
        style={styles.item}
        onPress={() => onSelect(item)}
        activeOpacity={0.7}
      >
        <MaterialCommunityIcons
          name="map-marker"
          size={20}
          color={colors.primary}
          style={styles.icon}
        />
        <View style={styles.itemContent}>
          <Text style={styles.itemName}>{item.name}</Text>
          <Text style={styles.itemLocation}>
            {item.region ? `${item.region}, ` : ''}
            {item.country}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.listContainer}>
        <FlatList
          data={suggestions}
          renderItem={renderItem}
          keyExtractor={(item, index) => `${item.name}-${item.country}-${index}`}
          style={styles.list}
          keyboardShouldPersistTaps="handled"
          nestedScrollEnabled
        />
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    zIndex: 1000,
    maxHeight: 200,
  },
  listContainer: {
    backgroundColor: colors.backgroundLight,
    borderRadius: 8,
    marginTop: 4,
    marginHorizontal: 16,
    shadowColor: colors.cardShadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  list: {
    maxHeight: 200,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  icon: {
    marginRight: 12,
  },
  itemContent: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 2,
  },
  itemLocation: {
    fontSize: 12,
    color: colors.textLight,
  },
});

export default AutoSuggestList;

