import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import ScreenHeader from '../common/ScreenHeader';
import Card from '../common/Card';
import Avatar from '../common/Avatar';
import { colors, radius } from '../../theme';

const accounts = [
  { name: 'Account 1', number: '1900 8988 1234', balance: '$20,000', branch: 'New York' },
  { name: 'Account 2', number: '8988 1234', balance: '$12,000', branch: 'New York' },
  { name: 'Account 3', number: '1900 1234 2222', balance: '$230,000', branch: 'New York' },
];

export default function AccountCard() {
  const [tab, setTab] = useState<'Account' | 'Card'>('Account');
  return (
    <View style={styles.root}>
      <ScreenHeader title="Account and card" />
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View style={styles.tabs}>
          {(['Account', 'Card'] as const).map((t) => (
            <Pressable key={t} onPress={() => setTab(t)} style={[styles.tab, tab === t && styles.tabOn]}>
              <Text style={[styles.tabText, tab === t && { color: colors.white }]}>{t}</Text>
            </Pressable>
          ))}
        </View>

        <View style={{ alignItems: 'center', marginVertical: 20 }}>
          <Avatar name="Push Puttichai" size={90} />
          <Text style={styles.name}>Push Puttichai</Text>
        </View>

        {accounts.map((a) => (
          <Card key={a.name} style={{ marginBottom: 14 }}>
            <View style={styles.row}>
              <Text style={styles.accName}>{a.name}</Text>
              <Text style={styles.accName}>{a.number}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Avalable balance</Text>
              <Text style={styles.value}>{a.balance}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Branch</Text>
              <Text style={styles.value}>{a.branch}</Text>
            </View>
          </Card>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },
  tabs: { flexDirection: 'row', gap: 12 },
  tab: { flex: 1, height: 40, borderRadius: radius.md, backgroundColor: colors.disabled, alignItems: 'center', justifyContent: 'center' },
  tabOn: { backgroundColor: colors.primary },
  tabText: { fontSize: 15, color: colors.text },
  name: { color: colors.primary, fontWeight: '700', fontSize: 16, marginTop: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  accName: { fontSize: 15, fontWeight: '600', color: colors.text },
  label: { fontSize: 12, color: colors.muted },
  value: { fontSize: 12, fontWeight: '700', color: colors.primary },
});
