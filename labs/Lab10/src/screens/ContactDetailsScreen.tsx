import React, { useEffect, useState } from 'react';
import {
  Alert,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import DetailRow from '../components/DetailRow';
import LoadingView from '../components/LoadingView';
import ErrorView from '../components/ErrorView';
import { getUser } from '../api/usersApi';
import { User } from '../types/User';
import { RootStackParamList } from '../types/Navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Details'>;

export default function ContactDetailsScreen({ route }: Props) {
  const { userId } = route.params;

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadUser();
  }, [userId]);

  async function loadUser() {
    try {
      setLoading(true);
      setError(null);

      const data = await getUser(userId);
      setUser(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to load contact.'
      );
    } finally {
      setLoading(false);
    }
  }

  async function openLink(url: string, errorMessage: string) {
    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert('Error', errorMessage);
    }
  }

  function dialPhoneNumber(phoneNumber: string) {
    const number = phoneNumber.split(' x')[0];
    openLink(
      `tel:${number}`,
      'The dialer could not be opened.'
    );
  }

  function openEmail(email: string) {
    openLink(
      `mailto:${email}`,
      'The email application could not be opened.'
    );
  }

  function openWebsite(website: string) {
    openLink(
      `https://${website}`,
      'The website could not be opened.'
    );
  }

  function openMap(lat: string, lng: string) {
    const url = Platform.OS === 'android'
      ? `geo:${lat},${lng}?q=${lat},${lng}`
      : `https://maps.apple.com/?ll=${lat},${lng}`;

    openLink(url, 'The map application could not be opened.');
  }

  if (loading) {
    return <LoadingView message="Loading contact..." />;
  }

  if (error) {
    return <ErrorView error={error} onRetry={loadUser} />;
  }

  if (!user) {
    return null;
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{user.name}</Text>

      <DetailRow label="ID" value={user.id.toString()} />
      <DetailRow label="Username" value={user.username} />

      <Text style={styles.label}>Email</Text>
      <Pressable onPress={() => openEmail(user.email)}>
        <Text style={styles.link}>{user.email}</Text>
      </Pressable>

      <Text style={styles.label}>Phone</Text>
      <Pressable onPress={() => dialPhoneNumber(user.phone)}>
        <Text style={styles.link}>{user.phone}</Text>
      </Pressable>

      <Text style={styles.label}>Website</Text>
      <Pressable onPress={() => openWebsite(user.website)}>
        <Text style={styles.link}>{user.website}</Text>
      </Pressable>

      <Text style={styles.section}>Address</Text>

      <DetailRow label="Street" value={user.address.street} />
      <DetailRow label="Suite" value={user.address.suite} />
      <DetailRow label="City" value={user.address.city} />
      <DetailRow label="Zip code" value={user.address.zipcode} />
      <DetailRow label="Latitude" value={user.address.geo.lat} />
      <DetailRow label="Longitude" value={user.address.geo.lng} />

      <Pressable
        onPress={() =>
          openMap(user.address.geo.lat, user.address.geo.lng)
        }
      >
        <Text style={styles.link}>Open in Maps</Text>
      </Pressable>

      <Text style={styles.section}>Company</Text>

      <DetailRow label="Name" value={user.company.name} />
      <DetailRow
        label="Catch phrase"
        value={user.company.catchPhrase}
      />
      <DetailRow label="Business" value={user.company.bs} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 18,
  },
  section: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 16,
    marginBottom: 10,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
  },
  link: {
    marginTop: 2,
    marginBottom: 10,
    fontSize: 16,
    color: '#0066cc',
    textDecorationLine: 'underline',
  },
});