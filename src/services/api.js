import { Platform } from 'react-native';
import axios from 'axios';

// For Android emulator, use 10.0.2.2 to reach host localhost; for iOS simulator and web, use localhost.
const HOST = Platform.OS === 'android' ? '192.168.1.4' : 'localhost';
const BASE_URL = `http://${HOST}:5111/api`;
const API_BASE_URL = `${BASE_URL}/user`;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// GET all users
export const getUsers = () => api.get('/');

// GET user by ID
export const getUserById = (id) => api.get(`/${id}`);

// POST create user
export const createUser = (user) => api.post('/', user);

// PUT update user
export const updateUser = (id, user) => api.put(`/${id}`, user);

// DELETE user
export const deleteUser = (id) => api.delete(`/${id}`);

// --- Inventory API ---
const inventoryApi = axios.create({
  baseURL: `${BASE_URL}/inventoryitem`,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getInventoryItems = () => inventoryApi.get('/');
export const getInventoryItemById = (id) => inventoryApi.get(`/${id}`);
export const createInventoryItem = (item) => inventoryApi.post('/', item);
export const updateInventoryItem = (id, item) => inventoryApi.put(`/${id}`, item);
export const deleteInventoryItem = (id) => inventoryApi.delete(`/${id}`);

export default api;
