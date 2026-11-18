import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Avatar from '../common/Avatar';
import { colors, radius } from '../../theme';

const rows = ['Password', 'Touch ID', 'Languages', 'App information'];

export default function Setting() {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.root}>
      <View style={{ paddingTop: insets.top + 12, paddingHorizontal: 20 }}>
        <Text style={styles.header}>Setting</Text>
      </View>
      <View style={styles.avatar}><Avatar name="Push Puttichai" size={90} /></View>

      <View style={styles.sheet}>
        <Text style={styles.name}>Push Puttichai</Text>
        {rows.map((r) => (
          <Pressable key={r} style={styles.row}>
            <Text style={styles.rowText}>{r}</Text>
            <Ionicons name="chevron-forward" size={20} color={colors.border} />
          </Pressable>
        ))}
        <View style={[styles.row, { borderBottomWidth: 0 }]}>
          <Text style={styles.rowText}>Customer care</Text>
          <Text style={styles.care}>19008989</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.primary },
  header: { color: colors.white, fontSize: 20, fontWeight: '600' },
  avatar: { alignItems: 'center', marginTop: 12, zIndex: 2, marginBottom: -45 },
  sheet: { flex: 1, backgroundColor: colors.white, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, paddingTop: 56, paddingHorizontal: 24 },
  name: { textAlign: 'center', color: colors.primary, fontSize: 16, fontWeight: '700', marginBottom: 20 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#EEEDF5' },
  rowText: { fontSize: 16, color: colors.text },
  care: { fontSize: 12, color: colors.muted },
});
