import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const InventoryCard = ({ item, onEdit, onDelete }) => {
  return (
    <View style={styles.card}>
      <View style={styles.infoSection}>
        <Text style={styles.InventoryItem_Id}>ID: {item.inventoryItem_Id}</Text>   
        <Text style={styles.sku}>SKU: {item.sku}</Text>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.detail}>{item.description}</Text>
        <Text style={styles.detail}>Qty: {item.quantity}  |  Price: ${item.price?.toFixed(2)}</Text>
      </View>
      <View style={styles.actionSection}>
        <TouchableOpacity style={styles.editButton} onPress={() => onEdit(item)}>
          <Text style={styles.editButtonText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.deleteButton} onPress={() => onDelete(item.inventoryItem_Id)}>
          <Text style={styles.deleteButtonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  infoSection: {
    flex: 1,
  },
  InventoryItem_Id: {
    fontSize: 12,
    color: '#888',
    fontWeight: '600',
  },
  sku: {
    fontSize: 12,
    color: '#888',
    fontWeight: '600',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 2,
  },
  detail: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  actionSection: {
    flexDirection: 'column',
    gap: 8,
  },
  editButton: {
    backgroundColor: '#27AE60',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  editButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  deleteButton: {
    backgroundColor: '#E74C3C',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default InventoryCard;
