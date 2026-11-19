import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Screen from '../common/Screen';
import BankCard from '../common/BankCard';
import Card from '../common/Card';
import { useStore, Tx } from '../../state/Store';
import { money } from '../../lib/format';
import { colors } from '../../theme';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
// [доход (синий), расход (розовый)] — высота столбцов
const bars = [[30, 40], [55, 65], [90, 80], [20, 30], [60, 55], [25, 35]];
const balances = [800, 1250, 2100, 1000, 1500, 900];

export default function TransactionReport() {
  const { cards, transactions } = useStore();
  const [sel, setSel] = useState(3);

  const groups: { day: string; items: Tx[] }[] = [];
  transactions.forEach((t) => {
    const g = groups.find((x) => x.day === t.day);
    if (g) g.items.push(t); else groups.push({ day: t.day, items: [t] });
  });

  return (
    <Screen title="Transaction report" dark>
      <BankCard card={cards[0]} />

      <Card style={{ marginTop: 8 }}>
        <Text style={styles.small}>Balance</Text>
        <Text style={styles.balance}>{balances[sel]} <Text style={styles.usd}>USD</Text></Text>
        <View style={styles.chart}>
          {bars.map(([up, down], i) => (
            <Pressable key={i} style={styles.barCol} onPress={() => setSel(i)} hitSlop={6}>
              <View style={{ height: up, width: 5, backgroundColor: colors.primary, borderRadius: 3, opacity: i === sel ? 1 : 0.6 }} />
              <View style={{ height: down, width: 5, backgroundColor: colors.pink, borderRadius: 3, marginTop: 2, opacity: i === sel ? 1 : 0.6 }} />
              <Text style={[styles.month, i === sel && { color: colors.primary, fontWeight: '700' }]}>{months[i]}</Text>
            </Pressable>
          ))}
        </View>
      </Card>

      {groups.map((g) => (
        <View key={g.day} style={{ marginTop: 18 }}>
          <Text style={styles.day}>{g.day}</Text>
          {g.items.map((h) => (
            <View key={h.id} style={styles.item}>
              <View style={[styles.icon, { backgroundColor: h.color }]}>
                <MaterialCommunityIcons name={h.icon} size={20} color={colors.white} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.itemTitle}>{h.title}</Text>
                {!!h.sub && <Text style={styles.itemSub}>{h.sub}</Text>}
              </View>
              <Text style={[styles.amount, { color: h.amount < 0 ? colors.pink : colors.primary }]}>
                {h.amount < 0 ? '- ' : '+'}{money(Math.abs(h.amount))}
              </Text>
            </View>
          ))}
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  small: { fontSize: 11, color: colors.muted },
  balance: { fontSize: 24, fontWeight: '700', color: colors.primary },
  usd: { fontSize: 11, color: colors.muted, fontWeight: '400' },
  chart: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 190, marginTop: 14, paddingHorizontal: 6 },
  barCol: { alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 },
  month: { fontSize: 10, color: colors.muted, marginTop: 8 },
  day: { fontSize: 11, color: colors.muted, marginBottom: 10 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 },
  icon: { width: 36, height: 36, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  itemTitle: { fontSize: 14, color: colors.text },
  itemSub: { fontSize: 10, color: colors.muted },
  amount: { fontSize: 14, fontWeight: '600' },
});
