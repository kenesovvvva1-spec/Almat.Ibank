import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import ScreenHeader from '../common/ScreenHeader';
import BankCard from '../common/BankCard';
import Card from '../common/Card';
import { colors, radius } from '../../theme';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
// [верх (синий), низ (розовый)]
const bars = [[30, 40], [55, 65], [90, 80], [20, 30], [60, 55], [25, 35]];

const history = [
  { day: 'Today', title: 'Water Bill', sub: 'Unsuccessfully', amount: '- $280', neg: true, icon: 'water', color: colors.primary },
  { day: 'Yesterday', title: 'Income: Salary Oct', sub: '', amount: '+$1200', neg: false, icon: 'cash', color: colors.pink },
] as const;

export default function TransactionReport() {
  return (
    <View style={styles.root}>
      <ScreenHeader title="Transaction report" dark />
      <ScrollView style={styles.sheet} contentContainerStyle={{ padding: 20 }}>
        <BankCard />

        <Card style={{ marginTop: 8 }}>
          <Text style={styles.small}>Balance</Text>
          <Text style={styles.balance}>1000 <Text style={styles.usd}>USD</Text></Text>

          <View style={styles.chart}>
            {bars.map(([up, down], i) => (
              <View key={i} style={styles.barCol}>
                <View style={{ height: up, width: 5, backgroundColor: colors.primary, borderRadius: 3 }} />
                <View style={{ height: down, width: 5, backgroundColor: colors.pink, borderRadius: 3, marginTop: 2 }} />
                <Text style={[styles.month, months[i] === 'Apr' && { color: colors.primary, fontWeight: '700' }]}>
                  {months[i]}
                </Text>
              </View>
            ))}
          </View>
        </Card>

        {history.map((h) => (
          <View key={h.title} style={{ marginTop: 18 }}>
            <Text style={styles.day}>{h.day}</Text>
            <View style={styles.item}>
              <View style={[styles.icon, { backgroundColor: h.color }]}>
                <MaterialCommunityIcons name={h.icon} size={20} color={colors.white} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.itemTitle}>{h.title}</Text>
                {!!h.sub && <Text style={styles.itemSub}>{h.sub}</Text>}
              </View>
              <Text style={[styles.amount, { color: h.neg ? colors.pink : colors.primary }]}>{h.amount}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.primary },
  sheet: { flex: 1, backgroundColor: colors.white, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl },
  small: { fontSize: 11, color: colors.muted },
  balance: { fontSize: 24, fontWeight: '700', color: colors.primary },
  usd: { fontSize: 11, color: colors.muted, fontWeight: '400' },
  chart: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 190, marginTop: 14, paddingHorizontal: 6 },
  barCol: { alignItems: 'center', justifyContent: 'center' },
  month: { fontSize: 10, color: colors.muted, marginTop: 8 },
  day: { fontSize: 11, color: colors.muted, marginBottom: 8 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  icon: { width: 36, height: 36, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  itemTitle: { fontSize: 14, color: colors.text },
  itemSub: { fontSize: 10, color: colors.muted },
  amount: { fontSize: 14, fontWeight: '600' },
});
