import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../common/Screen';
import { useStore } from '../../state/Store';
import { useNav } from '../../navigation/useNav';
import { colors } from '../../theme';

const langs = [
  ['🇻🇳', 'Vietnamese'], ['🇫🇷', 'French'], ['🇬🇧', 'English'], ['🇯🇵', 'Japanese'], ['🇵🇹', 'Portuguese'],
  ['🇨🇳', 'China'], ['🇰🇷', 'Korea'], ['🇳🇮', 'Nicaragua'], ['🇷🇺', 'Russia'],
];

export default function Language() {
  const { language, setLanguage } = useStore();
  const navigation = useNav();
  return (
    <Screen title="Language" contentStyle={{ paddingHorizontal: 20 }}>
      {langs.map(([flag, name]) => (
        <Pressable key={name} style={styles.row} onPress={() => { setLanguage(name); navigation.goBack(); }}>
          <Text style={styles.flag}>{flag}</Text>
          <Text style={[styles.name, name === language && { color: colors.primary, fontWeight: '700' }]}>{name}</Text>
          {name === language && <Ionicons name="checkmark" size={20} color={colors.primary} />}
        </Pressable>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#EEEDF5' },
  flag: { fontSize: 24, marginRight: 14 },
  name: { flex: 1, fontSize: 16, color: colors.muted },
});
