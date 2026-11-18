import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../theme';

type Props = { title: string; dark?: boolean; showBack?: boolean };

export default function ScreenHeader({ title, dark, showBack = true }: Props) {
  const nav = useNavigation();
  const insets = useSafeAreaInsets();
  const color = dark ? colors.white : colors.text;
  return (
    <View style={[styles.row, { paddingTop: insets.top + 12 }]}>
      {showBack && (
        <Pressable onPress={() => nav.goBack()} hitSlop={10} style={{ marginRight: 14 }}>
          <Ionicons name="chevron-back" size={26} color={color} />
        </Pressable>
      )}
      <Text style={[styles.title, { color }]}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingBottom: 16 },
  title: { fontSize: 20, fontWeight: '600' },
});
