import React, { useEffect, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import ContactRow from '../components/ContactRow';
import LoadingView from '../components/LoadingView';
import ErrorView from '../components/ErrorView';
import { getUsers } from '../api/usersApi';
import { User } from '../types/User';
import { RootStackParamList } from '../types/Navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Contacts'>;

export default function ContactListScreen({ navigation }: Props) {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    try {
      setLoading(true);
      setError(null);

      const data = await getUsers();
      setUsers(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to load contacts.'
      );
    } finally {
      setLoading(false);
    }
  }

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return <LoadingView message="Loading contacts..." />;
  }

  if (error) {
    return <ErrorView error={error} onRetry={loadUsers} />;
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Search contacts by name..."
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredUsers}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ContactRow
            user={item}
            onPress={() =>
              navigation.navigate('Details', {
                userId: item.id,
              })
            }
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  search: {
    margin: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#dddddd',
    borderRadius: 8,
    fontSize: 16,
  },
});