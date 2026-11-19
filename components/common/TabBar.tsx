import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../theme';

const icons: Record<string, keyof typeof Ionicons.glyphMap> = {
  Home: 'home',
  Search: 'search',
  Message: 'mail-outline',
  Setting: 'settings-sharp',
};

export default function TabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 12) }]}>
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        return (
          <Pressable
            key={route.key}
            onPress={() => {
              const e = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
              if (!focused && !e.defaultPrevented) navigation.navigate(route.name);
            }}
            style={[styles.item, focused && styles.itemActive]}
          >
            <Ionicons name={icons[route.name]} size={22} color={focused ? colors.white : colors.muted} />
            {focused && <Text style={styles.label}>{route.name}</Text>}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center',
    paddingTop: 12, backgroundColor: colors.white,
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 10, elevation: 10,
  },
  item: { flexDirection: 'row', alignItems: 'center', height: 38, paddingHorizontal: 14, borderRadius: 20, gap: 6 },
  itemActive: { backgroundColor: colors.primary, paddingHorizontal: 18 },
  label: { color: colors.white, fontSize: 13, fontWeight: '500' },
});
