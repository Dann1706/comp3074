import React from 'react';
import {
  Button,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type Props = {
  error: string;
  onRetry: () => void;
};

export default function ErrorView({ error, onRetry }: Props) {
  return (
    <View style={styles.center}>
      <Text style={styles.error}>Error: {error}</Text>
      <Button title="Retry" onPress={onRetry} />
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  error: {
    color: '#b00020',
    textAlign: 'center',
    marginBottom: 16,
  },
});