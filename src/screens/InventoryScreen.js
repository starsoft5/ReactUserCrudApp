import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  ActivityIndicator,
  RefreshControl,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import {
  getInventoryItems,
  createInventoryItem,
  updateInventoryItem,
  deleteInventoryItem,
} from '../services/api';
import InventoryForm from '../components/InventoryForm';
import InventoryCard from '../components/InventoryCard';

const InventoryScreen = ({ onGoBack }) => {
  const [items, setItems] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const scrollRef = useRef(null);

  const fetchItems = useCallback(async () => {
    try {
      setLoading(true);
      const response = await getInventoryItems();
      //alert(JSON.stringify(response.data));
      setItems(response.data);
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch inventory.\n' + (error.message || ''));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchItems();
    setRefreshing(false);
  };

  const handleAddItem = async (item) => {
    try {
      setLoading(true);
      await createInventoryItem(item);
      Alert.alert('Success', 'Item added successfully!');
      fetchItems();
    } catch (error) {
      Alert.alert('Error', 'Failed to add item.\n' + (error.response?.data || error.message));
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateItem = async (item) => {
    try {
      //alert(JSON.stringify(editingItem));
      //Alert.alert('Updating Item', `Updating item with IDsss: ${editingItem.inventoryItem_Id + item.name + item.description + item.quantity + item.price + item.sku}`);
      //setLoading(true);
      //Alert.alert('UPDATE', JSON.stringify(item));
      await updateInventoryItem(editingItem.inventoryItem_Id, item);
      Alert.alert('Success', 'Item updated successfully!');
      setEditingItem(null);
      fetchItems();
    } catch (error) {
      const errorMsg = error.response?.data?.message || error.response?.data || error.message || 'Unknown error';
      const displayMsg = typeof errorMsg === 'string' ? errorMsg : JSON.stringify(errorMsg);
      Alert.alert('Error', 'Failed to update item.\n' + displayMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteItem = (id) => {
    Alert.alert('Confirm Delete', `Are you sure you want to delete this item?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            //alert('Deleting Item with ID: ' + item.inventoryItem_Id);
            setLoading(true);
            await deleteInventoryItem(id);
            Alert.alert('Success', 'Item deleted successfully!');
            fetchItems();
          } catch (error) {
            Alert.alert('Error', 'Failed to delete item.\n' + (error.message || ''));
          } finally {
            setLoading(false);
          }
        },
      },
    ]);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  };

  const handleCancelEdit = () => {
    setEditingItem(null);
  };

  const handleSubmit = (item) => {
    if (editingItem) {
      //Alert.alert('Updating Item', `Updating item with ID: ${editingItem.inventoryItem_Id}`);
      alert('test: ' + JSON.stringify(item));
      handleUpdateItem(item);
    } else {
      handleAddItem(item);
    }
  };

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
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
        <TouchableOpacity style={styles.backButton} onPress={onGoBack}>
          <Text style={styles.backButtonText}>Back to Users</Text>
        </TouchableOpacity>

        <Text style={styles.header}>Inventory Management</Text>

        <TextInput
          style={styles.searchInput}
          placeholder="Search by name..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />

        <InventoryForm
          onSubmit={handleSubmit}
          editingItem={editingItem}
          onCancel={handleCancelEdit}
        />

        {loading && <ActivityIndicator size="large" color="#27AE60" style={styles.loader} />}

        <Text style={styles.listHeader}>Inventory List ({filteredItems.length})</Text>

        {filteredItems.length === 0 && !loading ? (
          <Text style={styles.emptyText}>
            {searchQuery ? 'No items match your search.' : 'No items found. Add one above!'}
          </Text>
        ) : (
          filteredItems.map((item) => (
            <InventoryCard
              key={item.inventoryItem_Id}
              item={item}
              onEdit={handleEdit}
              onDelete={handleDeleteItem}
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
  backButton: {
    backgroundColor: '#4A90D9',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 15,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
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

export default InventoryScreen;
