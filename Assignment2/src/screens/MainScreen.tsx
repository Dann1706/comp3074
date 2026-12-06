import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  Alert,
  ScrollView,
  StyleSheet,
  Keyboard,
} from 'react-native';

export default function MainScreen() {
  const [hours, setHours] = useState('');
  const [rate, setRate] = useState('');
  const [taxRate, setTaxRate] = useState('');

  const [pay, setPay] = useState(0);
  const [overtimePay, setOvertimePay] = useState(0);
  const [totalPay, setTotalPay] = useState(0);
  const [tax, setTax] = useState(0);

  const [hasCalculated, setHasCalculated] = useState(false);

  function calculatePay() {
    const h = Number(hours);
    const r = Number(rate);
    const t = Number(taxRate);

    if (
      hours.trim() === '' ||
      rate.trim() === '' ||
      taxRate.trim() === '' ||
      !Number.isFinite(h) ||
      !Number.isFinite(r) ||
      !Number.isFinite(t) ||
      h < 0 ||
      r < 0 ||
      t < 0 ||
      t > 1
    ) {
      setHasCalculated(false);

      Alert.alert(
        'Invalid Input',
        'Enter valid hours, hourly rate, and a tax rate between 0 and 1.'
      );
      return;
    }

    let regularPay = 0;
    let overtime = 0;

    if (h <= 40) {
      regularPay = h * r;
    } else {
      regularPay = 40 * r;
      overtime = (h - 40) * r * 1.5;
    }

    setPay(regularPay);
    setOvertimePay(overtime);
    setTotalPay(regularPay + overtime);
    setTax(regularPay * t);

    setHasCalculated(true);
    Keyboard.dismiss();
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>Pay Calculator</Text>

      <Text style={styles.label}>Hours Worked</Text>
      <TextInput
        style={styles.input}
        value={hours}
        onChangeText={setHours}
        keyboardType="decimal-pad"
        placeholder="Enter hours worked"
        placeholderTextColor="#777777"
      />

      <Text style={styles.label}>Hourly Rate ($)</Text>
      <TextInput
        style={styles.input}
        value={rate}
        onChangeText={setRate}
        keyboardType="decimal-pad"
        placeholder="Enter hourly rate"
        placeholderTextColor="#777777"
      />

      <Text style={styles.label}>Tax Rate</Text>
      <TextInput
        style={styles.input}
        value={taxRate}
        onChangeText={setTaxRate}
        keyboardType="decimal-pad"
        placeholder="e.g. 0.15 for 15%"
        placeholderTextColor="#777777"
      />

      <Pressable
        style={styles.button}
        onPress={calculatePay}
      >
        <Text style={styles.buttonText}>
          Calculate Pay
        </Text>
      </Pressable>

      {hasCalculated && (
        <View style={styles.results}>
          <Text style={styles.resultTitle}>
            Pay Summary
          </Text>

          <Text style={styles.result}>
            Regular Pay: ${pay.toFixed(2)}
          </Text>

          <Text style={styles.result}>
            Overtime Pay: ${overtimePay.toFixed(2)}
          </Text>

          <Text style={styles.total}>
            Total Pay: ${totalPay.toFixed(2)}
          </Text>

          <Text style={styles.result}>
            Tax: ${tax.toFixed(2)}
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#EFE8DD',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 24,
    color: '#303841',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#303841',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#76ABAE',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginBottom: 18,
    color: '#303841',
  },
  button: {
    backgroundColor: '#76ABAE',
    borderRadius: 10,
    padding: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: '#303841',
    fontSize: 16,
    fontWeight: 'bold',
  },
  results: {
    backgroundColor: '#76ABAE',
    borderRadius: 12,
    padding: 20,
    marginTop: 24,
  },
  resultTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#303841',
  },
  result: {
    fontSize: 16,
    marginBottom: 12,
    color: '#303841',
  },
  total: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#303841',
  },
});