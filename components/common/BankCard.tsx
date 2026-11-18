import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, radius } from '../../theme';

type Props = { holder?: string; type?: string; number?: string; balance?: string };

export default function BankCard({
  holder = 'John Smith',
  type = 'Amazon Platinium',
  number = '4756',
  balance = '$3.469.52',
}: Props) {
  return (
    <View style={styles.wrap}>
      <View style={styles.card}>
        <View style={styles.circle} />
        <Text style={styles.holder}>{holder}</Text>
        <Text style={styles.type}>{type}</Text>
        <View style={styles.numRow}>
          <Text style={styles.num}>{number}</Text>
          <Text style={styles.num}>••••  ••••</Text>
          <Text style={styles.num}>9018</Text>
        </View>
        <Text style={styles.balance}>{balance}</Text>
        <Text style={styles.visa}>VISA</Text>
      </View>
      <View style={[styles.stack, { backgroundColor: colors.pink, bottom: -8, left: 14, right: 14 }]} />
      <View style={[styles.stack, { backgroundColor: colors.primary, bottom: -14, left: 28, right: 28, zIndex: -2 }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 16 },
  card: { height: 204, borderRadius: radius.md, backgroundColor: colors.primaryDark, padding: 20, overflow: 'hidden' },
  circle: { position: 'absolute', right: -40, top: -30, width: 180, height: 180, borderRadius: 90, backgroundColor: '#4DA8FF' },
  holder: { color: colors.white, fontSize: 24, marginTop: 4 },
  type: { color: colors.white, fontSize: 13, fontWeight: '600', marginTop: 28 },
  numRow: { flexDirection: 'row', justifyContent: 'space-between', width: 220, marginTop: 10 },
  num: { color: colors.white, fontSize: 14 },
  balance: { color: colors.white, fontSize: 20, fontWeight: '700', marginTop: 8 },
  visa: { position: 'absolute', right: 22, bottom: 16, color: colors.white, fontSize: 22, fontWeight: '900', fontStyle: 'italic' },
  stack: { position: 'absolute', height: 14, borderBottomLeftRadius: 10, borderBottomRightRadius: 10, zIndex: -1 },
});
