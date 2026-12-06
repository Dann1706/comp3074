import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>About</Text>

        <Text style={styles.subtitle}>
          Pay Calculator
        </Text>

        <Text style={styles.label}>Student Name</Text>
        <Text style={styles.value}>Daniel Alvarez</Text>

        <Text style={styles.label}>Student ID</Text>
        <Text style={styles.value}>101589165</Text>

        <Text style={styles.footer}>
          COMP3074 - Assignment 2
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#EFE8DD',
  },
  card: {
    backgroundColor: '#76ABAE',
    borderRadius: 12,
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#303841',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#303841',
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    color: '#303841',
    marginBottom: 6,
  },
  value: {
    fontSize: 18,
    fontWeight: '600',
    color: '#303841',
    marginBottom: 20,
  },
  footer: {
    fontSize: 14,
    color: '#303841',
    textAlign: 'center',
    marginTop: 16,
  },
});