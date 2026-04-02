import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Alert,
  ActivityIndicator,
  RefreshControl,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TextInput,
} from 'react-native';
import { getUsers, createUser, updateUser, deleteUser } from '../services/api';
import UserForm from '../components/UserForm';
import UserCard from '../components/UserCard';

const HomeScreen = ({ onGoToInventory }) => {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const scrollRef = useRef(null);

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      const response = await getUsers();
      setUsers(response.data);
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch users.\n' + (error.message || ''));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchUsers();
    setRefreshing(false);
  };

  const handleAddUser = async (user) => {
    try {
      alert('hi');
      setLoading(true);
      await createUser(user);
      Alert.alert('Success', 'User added successfully!');
      fetchUsers();
    } catch (error) {
      Alert.alert('Error', 'Failed to add user.\n' + (error.response?.data || error.message));
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateUser = async (user) => {
    try {
      setLoading(true);
      await updateUser(user.userId, user);
      Alert.alert('Success', 'User updated successfully!');
      setEditingUser(null);
      fetchUsers();
    } catch (error) {
      const errorMsg = error.response?.data?.message || error.response?.data || error.message || 'Unknown error';
      const displayMsg = typeof errorMsg === 'string' ? errorMsg : JSON.stringify(errorMsg);
      Alert.alert('Error', 'Failed to update user.\n' + displayMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = (id) => {
    Alert.alert('Confirm Delete', `Are you sure you want to delete user ${id}?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            setLoading(true);
            await deleteUser(id);
            Alert.alert('Success', 'User deleted successfully!');
            fetchUsers();
          } catch (error) {
            Alert.alert('Error', 'Failed to delete user.\n' + (error.message || ''));
          } finally {
            setLoading(false);
          }
        },
      },
    ]);
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  };

  const handleCancelEdit = () => {
    setEditingUser(null);
  };

  const handleSubmit = (user) => {
    if (editingUser) {
      handleUpdateUser(user);
    } else {
      handleAddUser(user);
    }
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.scrollContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <Text style={styles.header}>User Management</Text>

        <TextInput
          style={styles.searchInput}
          placeholder="Search by name..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />

        <UserForm
          onSubmit={handleSubmit}
          editingUser={editingUser}
          onCancel={handleCancelEdit}
          onGoToInventory={onGoToInventory}
        />

        {loading && <ActivityIndicator size="large" color="#4A90D9" style={styles.loader} />}

        <Text style={styles.listHeader}>Users List ({filteredUsers.length})</Text>

        {filteredUsers.length === 0 && !loading ? (
          <Text style={styles.emptyText}>
            {searchQuery ? 'No users match your search.' : 'No users found. Add one above!'}
          </Text>
        ) : (
          filteredUsers.map((item) => (
            <UserCard
              key={String(item.user_Id)}
              user={item}
              onEdit={handleEdit}
              onDelete={handleDeleteUser}
            />
          ))
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
  },
  scrollContent: {
    padding: 16,
    paddingTop: 50,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#333',
    marginBottom: 20,
  },
  searchInput: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 20,
    backgroundColor: '#fff',
  },
  listHeader: {
    fontSize: 18,
    fontWeight: '600',
    color: '#444',
    marginBottom: 12,
  },
  loader: {
    marginVertical: 15,
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    fontSize: 16,
    marginTop: 20,
  },
});

export default HomeScreen;
