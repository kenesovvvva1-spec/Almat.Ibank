import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import ScreenHeader from '../common/ScreenHeader';
import Card from '../common/Card';
import { colors } from '../../theme';

const bills = [
  { title: 'Electric bill', sub: 'Pay electric bill this month', icon: 'flash', color: colors.orange },
  { title: 'Water bill', sub: 'Pay water bill this month', icon: 'water', color: colors.blue },
  { title: 'Mobile bill', sub: 'Pay mobile bill this month', icon: 'cellphone', color: colors.pink },
  { title: 'Internet bill', sub: 'Pay internet bill this month', icon: 'wifi', color: colors.primary },
] as const;

export default function PayBill() {
  return (
    <View style={styles.root}>
      <ScreenHeader title="Pay the bill" />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 14 }}>
        {bills.map((b) => (
          <Card key={b.title} style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{b.title}</Text>
              <Text style={styles.sub}>{b.sub}</Text>
            </View>
            <MaterialCommunityIcons name={b.icon} size={52} color={b.color} />
          </Card>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },
  card: { flexDirection: 'row', alignItems: 'center', height: 94 },
  title: { fontSize: 15, fontWeight: '600', color: colors.text },
  sub: { fontSize: 11, color: colors.muted, marginTop: 6 },
});
