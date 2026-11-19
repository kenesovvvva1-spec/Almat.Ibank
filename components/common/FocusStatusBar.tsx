import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { useIsFocused } from '@react-navigation/native';

/** Статус-бар меняется только у экрана, который сейчас в фокусе */
export default function FocusStatusBar({ light }: { light: boolean }) {
  const focused = useIsFocused();
  return focused ? <StatusBar style={light ? 'light' : 'dark'} /> : null;
}
