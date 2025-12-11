import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../utils/colors';

/**
 * Error banner component
 * Displays error messages with dismiss functionality
 */
const ErrorBanner = ({ error, onDismiss, style }) => {
  if (!error) return null;

  return (
    <View style={[styles.container, style]}>
      <View style={styles.content}>
        <MaterialCommunityIcons
          name="alert-circle"
          size={20}
          color={colors.error}
        />
        <Text style={styles.errorText}>{error}</Text>
      </View>
      {onDismiss && (
        <TouchableOpacity onPress={onDismiss} style={styles.dismissButton}>
          <MaterialCommunityIcons
            name="close"
            size={20}
            color={colors.textLight}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFEBEE',
    borderLeftWidth: 4,
    borderLeftColor: colors.error,
    borderRadius: 8,
    padding: 12,
    marginVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  content: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
  },
  errorText: {
    color: colors.error,
    fontSize: 14,
    marginLeft: 8,
    flex: 1,
  },
  dismissButton: {
    padding: 4,
  },
});

export default ErrorBanner;

