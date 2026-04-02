import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import HomeScreen from './src/screens/HomeScreen';
import InventoryScreen from './src/screens/InventoryScreen';

export default function App() {
  const [screen, setScreen] = useState('home');

  return (
    <>
      <StatusBar style="auto" />
      {screen === 'home' ? (
        <HomeScreen onGoToInventory={() => setScreen('inventory')} />
      ) : (
        <InventoryScreen onGoBack={() => setScreen('home')} />
      )}
    </>
  );
}
