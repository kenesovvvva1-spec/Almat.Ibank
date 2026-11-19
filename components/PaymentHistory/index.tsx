import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import Screen from '../common/Screen';
import Card from '../common/Card';
import { BillKind, useStore } from '../../state/Store';
import { money } from '../../lib/format';
import { colors } from '../../theme';

const TABS: { kind: BillKind; label: string }[] = [
  { kind: 'electric', label: 'Electric' },
  { kind: 'water', label: 'Water' },
  { kind: 'mobile', label: 'Mobile' },
  { kind: 'internet', label: 'Internet' },
];

export default function PaymentHistory() {
  const { billPayments } = useStore();
  const [tab, setTab] = useState<BillKind>('electric');
  const list = billPayments.filter((p) => p.kind === tab);
  const isInternet = tab === 'internet';

  return (
    <Screen title="Payment history">
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16, flexGrow: 0 }}>
        {TABS.map((t) => (
          <Pressable key={t.kind} onPress={() => setTab(t.kind)} style={[styles.tab, tab === t.kind && styles.tabOn]}>
            <Text style={[styles.tabText, tab === t.kind && { color: colors.white }]}>{t.label}</Text>
          </Pressable>
        ))}
      </ScrollView>
      {list.map((p) => (
        <Card key={p.id} style={{ marginBottom: 12, padding: 14 }}>
          <View style={styles.row}>
            <Text style={styles.month}>{p.month}</Text>
            <Text style={styles.date}>{p.date}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.k}>Status  <Text style={{ color: p.ok ? colors.primary : colors.pink, fontWeight: '700' }}>{p.ok ? 'Successfully' : 'Unsuccessfully'}</Text></Text>
            <Text style={styles.k}>Amount  <Text style={styles.amount}>{money(p.amount)}</Text></Text>
          </View>
          {isInternet && <Text style={styles.k}>Company  <Text style={{ color: colors.primary, fontWeight: '700' }}>{p.company}</Text></Text>}
        </Card>
      ))}
      {list.length === 0 && <Text style={{ textAlign: 'center', color: colors.muted, marginTop: 30 }}>No payments yet</Text>}
    </Screen>
  );
}

const styles = StyleSheet.create({
  tab: { height: 36, paddingHorizontal: 22, borderRadius: 18, backgroundColor: colors.disabled, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  tabOn: { backgroundColor: colors.primary },
  tabText: { fontSize: 14, color: colors.text },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  month: { fontSize: 14, fontWeight: '600', color: colors.text },
  date: { fontSize: 11, color: colors.muted },
  k: { fontSize: 10, color: colors.muted },
  amount: { fontSize: 11, color: colors.primary, fontWeight: '700' },
});
