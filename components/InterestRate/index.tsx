import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Screen from '../common/Screen';
import { colors } from '../../theme';

const rows: [string, string, string][] = [
  ['Individual customers', '1m', '4.50%'], ['Corporate customers', '2m', '5.50%'],
  ['Individual customers', '1m', '4.50%'], ['Corporate customers', '6m', '2.50%'],
  ['Individual customers', '1m', '4.50%'], ['Corporate customers', '8m', '6.50%'],
  ['Individual customers', '1m', '4.50%'], ['Individual customers', '1m', '4.50%'],
  ['Corporate customers', '7m', '6.80%'], ['Individual customers', '1m', '4.50%'],
  ['Corporate customers', '12m', '5.90%'], ['Individual customers', '1m', '4.50%'],
];

export default function InterestRate() {
  return (
    <Screen title="Interest rate" contentStyle={{ paddingHorizontal: 20 }}>
      <View style={styles.row}>
        <Text style={[styles.head, { flex: 1 }]}>Interest kind</Text>
        <Text style={[styles.head, { width: 70 }]}>Deposit</Text>
        <Text style={[styles.head, { width: 50 }]}>Rate</Text>
      </View>
      {rows.map(([k, d, r], i) => (
        <View key={i} style={styles.row}>
          <Text style={[styles.cell, { flex: 1 }]}>{k}</Text>
          <Text style={[styles.cell, { width: 70 }]}>{d}</Text>
          <Text style={[styles.cell, { width: 50, color: colors.primary, fontWeight: '600' }]}>{r}</Text>
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#EEEDF5' },
  head: { fontSize: 13, color: colors.muted },
  cell: { fontSize: 14, color: colors.text },
});
