import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './navigation/AppNavigator';
import { StoreProvider } from './state/Store';

export default function App() {
  return (
    <SafeAreaProvider>
      <StoreProvider>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </StoreProvider>
    </SafeAreaProvider>
  );
}
