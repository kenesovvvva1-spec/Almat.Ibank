import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import ScreenHeader from '../common/ScreenHeader';
import { colors } from '../../theme';

const rates = [
  { country: 'Vietnam', flag: '🇻🇳', buy: '1.403', sell: '1.746' },
  { country: 'Nicaragua', flag: '🇳🇮', buy: '9.123', sell: '12.09' },
  { country: 'Korea', flag: '🇰🇷', buy: '3.704', sell: '5.151' },
  { country: 'Russia', flag: '🇷🇺', buy: '116.0', sell: '144.4' },
  { country: 'China', flag: '🇨🇳', buy: '1.725', sell: '2.234' },
  { country: 'Portugal', flag: '🇵🇹', buy: '1.403', sell: '1.746' },
  { country: 'France', flag: '🇫🇷', buy: '23.45', sell: '34.56' },
];

export default function ExchangeRate() {
  return (
    <View style={styles.root}>
      <ScreenHeader title="Exchange rate" />
      <View style={[styles.row, { borderBottomWidth: 0 }]}>
        <Text style={[styles.head, { flex: 1 }]}>Country</Text>
        <Text style={[styles.head, styles.num]}>Buy</Text>
        <Text style={[styles.head, styles.num]}>Sell</Text>
      </View>
      <FlatList
        data={rates}
        keyExtractor={(r, i) => r.country + i}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.flag}>{item.flag}</Text>
            <Text style={[styles.cell, { flex: 1 }]}>{item.country}</Text>
            <Text style={[styles.cell, styles.num]}>{item.buy}</Text>
            <Text style={[styles.cell, styles.num]}>{item.sell}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, marginHorizontal: 20, borderBottomWidth: 1, borderBottomColor: '#EEEDF5' },
  head: { fontSize: 15, color: colors.muted },
  flag: { fontSize: 26, marginRight: 14 },
  cell: { fontSize: 16, color: colors.text },
  num: { width: 70, textAlign: 'left' },
});
