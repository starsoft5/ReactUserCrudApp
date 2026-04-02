import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';

const InventoryForm = ({ onSubmit, editingItem, onCancel }) => {
  const [InventoryItem_Id, setInventoryItem_Id] = useState(0);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');
  const [sku, setSku] = useState('');

  useEffect(() => {
    if (editingItem) {
      alert('positive');
      setInventoryItem_Id(editingItem.InventoryItem_Id);
      setName(editingItem.name || '');
      setDescription(editingItem.description || '');
      setQuantity(String(editingItem.quantity ?? ''));
      setPrice(String(editingItem.price ?? ''));
      setSku(editingItem.sku || '');
    } else {
      alert('negative');
      clearForm();
    }
  }, [editingItem]);

  const clearForm = () => {
    setInventoryItem_Id(0);
    setName('');
    setDescription('');
    setQuantity('');
    setPrice('');
    setSku('');
  };

  const handleSubmit = () => {
    if (!name || !description || !quantity || !price || !sku) {
      Alert.alert('Validation Error', 'All fields are required.');
      return;
    }

    const item = {
      InventoryItem_Id:0,
      name: name.trim(),
      description: description.trim(),
      quantity: parseInt(quantity, 10),
      price: parseFloat(price),
      sku: sku.trim(),
    };
    //alert('Submit');
    //alert('JSON' +JSON.stringify(item));
    onSubmit(item);
    if (!editingItem) clearForm();
  };

  return (
    <View style={styles.formContainer}>
      <Text style={styles.formTitle}>
        {editingItem ? 'Edit Item' : 'Add New Item'}
      </Text>

      <Text style={styles.label}>Id</Text>
      <TextInput
        style={styles.input}
        placeholder="Id"
        value={InventoryItem_Id}
        onChangeText={setInventoryItem_Id}
        //readOnly={true}
      />

      <Text style={styles.label}>Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Name"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Description</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Description"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Text style={styles.label}>Quantity</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Quantity"
        value={quantity}
        onChangeText={setQuantity}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Price</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Price"
        value={price}
        onChangeText={setPrice}
        keyboardType="decimal-pad"
      />

      <Text style={styles.label}>SKU</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter SKU"
        value={sku}
        onChangeText={setSku}
      />

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>
            {editingItem ? 'Update' : 'Add Item'}
          </Text>
        </TouchableOpacity>

        {editingItem && (
          <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  formContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
    textAlign: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
    marginBottom: 5,
    marginTop: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
    gap: 10,
  },
  submitButton: {
    backgroundColor: '#27AE60',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    flex: 1,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  cancelButton: {
    backgroundColor: '#999',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  cancelButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default InventoryForm;
