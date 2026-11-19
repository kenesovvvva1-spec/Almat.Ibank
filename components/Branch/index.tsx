import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../common/Screen';
import { colors } from '../../theme';

const branches = [
  { id: 1, name: 'Bank 1656 Union Street', dist: '50 m', x: 0.2, y: 0.25 },
  { id: 2, name: 'Bank Secaucus', dist: '1,2 km', x: 0.62, y: 0.2 },
  { id: 3, name: 'Bank 1657 Riverside Drive', dist: '5,3 km', x: 0.45, y: 0.6 },
  { id: 4, name: 'Bank Rutherford', dist: '70 m', x: 0.85, y: 0.7 },
  { id: 5, name: 'Bank 1656 Union Street', dist: '30 m', x: 0.12, y: 0.65 },
];

export default function Branch() {
  const [q, setQ] = useState('Bank');
  const [sel, setSel] = useState<number>();
  const list = branches.filter((b) => b.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <Screen title="Branch" scroll={false} contentStyle={{ padding: 0 }}>
      {/* Упрощённая «карта»: без нативных карт, чтобы проект запускался в Expo Go без ключей */}
      <View style={styles.map}>
        {[0.25, 0.5, 0.75].map((p) => (
          <View key={'h' + p} style={[styles.road, { top: `${p * 100}%`, left: 0, right: 0, height: 6 }]} />
        ))}
        {[0.3, 0.6].map((p) => (
          <View key={'v' + p} style={[styles.road, { left: `${p * 100}%`, top: 0, bottom: 0, width: 6 }]} />
        ))}
        <View style={styles.me}><Ionicons name="navigate" size={22} color={colors.pink} /></View>
        {list.map((b) => (
          <Pressable key={b.id} style={{ position: 'absolute', left: `${b.x * 100 - 4}%`, top: `${b.y * 100 - 10}%` }} onPress={() => setSel(b.id)}>
            <Ionicons name="location-sharp" size={sel === b.id ? 38 : 30} color={sel === b.id ? colors.pink : colors.primary} />
          </Pressable>
        ))}
      </View>

      <View style={styles.sheet}>
        <View style={styles.grab} />
        <View style={styles.search}>
          <Ionicons name="search" size={16} color={colors.muted} />
          <TextInput value={q} onChangeText={setQ} placeholder="Search branch" placeholderTextColor={colors.muted} style={styles.input} />
          {!!q && <Pressable onPress={() => setQ('')} hitSlop={10}><Ionicons name="close-circle" size={18} color={colors.muted} /></Pressable>}
        </View>
        {list.map((b) => (
          <Pressable key={b.id} style={styles.row} onPress={() => setSel(b.id)}>
            <Ionicons name="location-sharp" size={18} color={sel === b.id ? colors.pink : colors.primary} />
            <Text style={[styles.name, sel === b.id && { fontWeight: '700' }]}>{b.name}</Text>
            <Text style={styles.dist}>{b.dist}</Text>
          </Pressable>
        ))}
        {list.length === 0 && <Text style={{ textAlign: 'center', color: colors.muted, marginTop: 20 }}>No branches found</Text>}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  map: { height: 280, backgroundColor: '#E9E8EE', overflow: 'hidden' },
  road: { position: 'absolute', backgroundColor: '#FFFFFF' },
  me: { position: 'absolute', left: '40%', top: '42%' },
  sheet: { flex: 1, marginTop: -20, backgroundColor: colors.white, borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 16 },
  grab: { alignSelf: 'center', width: 36, height: 4, borderRadius: 2, backgroundColor: colors.border, marginBottom: 12 },
  search: { flexDirection: 'row', alignItems: 'center', height: 40, borderRadius: 20, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 14, marginBottom: 8 },
  input: { flex: 1, marginHorizontal: 8, color: colors.text },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#EEEDF5' },
  name: { flex: 1, marginLeft: 10, fontSize: 14, color: colors.text },
  dist: { fontSize: 11, color: colors.muted },
});
