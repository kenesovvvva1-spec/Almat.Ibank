import React, { useState } from 'react';
import { View, Text, Pressable, TextInput, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Screen from '../common/Screen';
import Card from '../common/Card';
import Avatar from '../common/Avatar';
import { useNav } from '../../navigation/useNav';
import { BenGroup, useStore } from '../../state/Store';
import { colors } from '../../theme';

const SECTIONS: { group: BenGroup; title: string }[] = [
  { group: 'card', title: 'Transfer via card number' },
  { group: 'same', title: 'Transfer to the same bank' },
  { group: 'other', title: 'Transfer to another bank' },
];

export default function Beneficiary() {
  const navigation = useNav();
  const insets = useSafeAreaInsets();
  const { beneficiaries, removeBeneficiary } = useStore();
  const [searching, setSearching] = useState(false);
  const [q, setQ] = useState('');

  const filtered = beneficiaries.filter((b) => !q || b.name.toLowerCase().includes(q.toLowerCase()) || b.number.includes(q));

  const remove = (id: string, name: string) =>
    Alert.alert('Delete beneficiary', `Remove ${name} from the directory?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => removeBeneficiary(id) },
    ]);

  return (
    <View style={{ flex: 1 }}>
      <Screen
        title="Beneficiary"
        bg={colors.screen}
        right={
          <Pressable onPress={() => { setSearching((s) => !s); setQ(''); }} hitSlop={10}>
            <Ionicons name={searching ? 'close' : 'search'} size={22} color={colors.text} />
          </Pressable>
        }
        contentStyle={{ paddingBottom: 100 }}
      >
        {searching && (
          <View style={styles.search}>
            <Ionicons name="search" size={16} color={colors.muted} />
            <TextInput autoFocus value={q} onChangeText={setQ} placeholder="Search name or number" placeholderTextColor={colors.muted} style={styles.searchInput} />
          </View>
        )}
        {SECTIONS.map((s) => {
          const items = filtered.filter((b) => b.group === s.group);
          if (!items.length) return null;
          return (
            <View key={s.group} style={{ marginBottom: 18 }}>
              <Text style={styles.section}>{s.title}</Text>
              <Card style={{ paddingVertical: 6 }}>
                {items.map((b, i) => (
                  <Pressable
                    key={b.id}
                    style={[styles.row, i < items.length - 1 && styles.sep]}
                    onPress={() => navigation.navigate('Transfer', { beneficiaryId: b.id })}
                    onLongPress={() => remove(b.id, b.name)}
                  >
                    <Avatar name={b.name} size={36} photo={b.photo} />
                    <View style={{ marginLeft: 12 }}>
                      <Text style={styles.name}>{b.name}</Text>
                      <Text style={styles.num}>{b.number}</Text>
                    </View>
                  </Pressable>
                ))}
              </Card>
            </View>
          );
        })}
        {filtered.length === 0 && <Text style={{ textAlign: 'center', color: colors.muted, marginTop: 40 }}>Nobody found</Text>}
        <Text style={styles.tip}>Tap to transfer · long-press to delete</Text>
      </Screen>
      <Pressable style={[styles.fab, { bottom: Math.max(insets.bottom, 16) + 16 }]} onPress={() => navigation.navigate('AddBeneficiary')}>
        <Ionicons name="add" size={30} color={colors.white} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  search: { flexDirection: 'row', alignItems: 'center', height: 40, borderRadius: 20, backgroundColor: colors.white, paddingHorizontal: 14, marginBottom: 16, borderWidth: 1, borderColor: colors.border },
  searchInput: { flex: 1, marginLeft: 8, color: colors.text },
  section: { fontSize: 11, color: colors.muted, marginBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  sep: { borderBottomWidth: 1, borderBottomColor: '#EEEDF5' },
  name: { fontSize: 15, color: colors.text },
  num: { fontSize: 11, color: colors.muted, marginTop: 2 },
  tip: { textAlign: 'center', fontSize: 11, color: colors.muted, marginTop: 4 },
  fab: { position: 'absolute', right: 20, width: 52, height: 52, borderRadius: 26, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', elevation: 6, shadowColor: colors.primary, shadowOpacity: 0.3, shadowRadius: 8, shadowOffset: { width: 0, height: 4 } },
});
