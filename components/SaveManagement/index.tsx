import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Screen from '../common/Screen';
import Card from '../common/Card';
import { useStore } from '../../state/Store';
import { money } from '../../lib/format';
import { colors } from '../../theme';

export default function SaveManagement() {
  const { deposits } = useStore();
  return (
    <Screen title="Management" bg={colors.screen}>
      {deposits.map((d) => (
        <Card key={d.id} style={{ marginBottom: 14 }}>
          <View style={styles.row}>
            <Text style={styles.head}>Account</Text>
            <Text style={styles.head}>{d.account}</Text>
          </View>
          {([
            ['From', d.from], ['To', d.to], ['Time deposit', `${d.months} months`],
            ['Interest rate', `${d.rate}%`], ['Amount', money(d.amount)],
          ] as const).map(([k, v]) => (
            <View key={k} style={styles.row}>
              <Text style={styles.k}>{k}</Text>
              <Text style={styles.v}>{v}</Text>
            </View>
          ))}
        </Card>
      ))}
      {deposits.length === 0 && <Text style={{ textAlign: 'center', color: colors.muted, marginTop: 40 }}>No save online accounts yet</Text>}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  head: { fontSize: 14, fontWeight: '600', color: colors.text },
  k: { fontSize: 11, color: colors.muted },
  v: { fontSize: 11, fontWeight: '700', color: colors.primary },
});
