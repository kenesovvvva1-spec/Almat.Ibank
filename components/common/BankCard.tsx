import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { colors, radius } from '../../theme';
import { money } from '../../lib/format';
import { BankCardT } from '../../state/Store';

type Props = { card?: Partial<BankCardT>; stacked?: boolean; onPress?: () => void };

export default function BankCard({ card, stacked = true, onPress }: Props) {
  const c = {
    holder: 'John Smith', type: 'Amazon Platinium', number: '4756 •••• •••• 9018', balance: 3469.52, variant: 'blue', ...card,
  };
  const orange = c.variant === 'orange';
  const parts = c.number.split(' ');
  return (
    <Pressable style={[styles.wrap, stacked && { marginBottom: 18 }]} onPress={onPress} disabled={!onPress}>
      <View style={[styles.card, { backgroundColor: orange ? '#FFB84D' : colors.primaryDark }]}>
        <View style={[styles.circle, orange ? { backgroundColor: '#FFC871' } : { backgroundColor: '#4DA8FF' }]} />
        {orange && <View style={[styles.dot, { right: 60, top: 70, width: 24, height: 24 }]} />}
        <Text style={[styles.holder, orange && { color: '#FFE3B0' }]}>{c.holder}</Text>
        <Text style={styles.type}>{c.type}</Text>
        <View style={styles.numRow}>
          {parts.map((p, i) => <Text key={i} style={styles.num}>{p}</Text>)}
        </View>
        <Text style={styles.balance}>{money(c.balance)}</Text>
        {orange ? (
          <View style={styles.mc}>
            <View style={[styles.mcDot, { backgroundColor: '#FFFFFFAA' }]} />
            <View style={[styles.mcDot, { backgroundColor: '#FFFFFF66', marginLeft: -10 }]} />
          </View>
        ) : (
          <Text style={styles.visa}>VISA</Text>
        )}
      </View>
      {stacked && (
        <>
          <View style={[styles.stack, { backgroundColor: colors.pink, bottom: -8, left: 14, right: 14 }]} />
          <View style={[styles.stack, { backgroundColor: colors.primary, bottom: -14, left: 28, right: 28, zIndex: -2 }]} />
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {},
  card: { height: 190, borderRadius: radius.md, padding: 20, overflow: 'hidden' },
  circle: { position: 'absolute', right: -40, top: -30, width: 180, height: 180, borderRadius: 90 },
  dot: { position: 'absolute', borderRadius: 20, backgroundColor: '#FFC871' },
  holder: { color: colors.white, fontSize: 24, marginTop: 4 },
  type: { color: colors.white, fontSize: 13, fontWeight: '600', marginTop: 26 },
  numRow: { flexDirection: 'row', justifyContent: 'space-between', width: 230, marginTop: 8 },
  num: { color: colors.white, fontSize: 14 },
  balance: { color: colors.white, fontSize: 20, fontWeight: '700', marginTop: 8 },
  visa: { position: 'absolute', right: 22, bottom: 16, color: colors.white, fontSize: 22, fontWeight: '900', fontStyle: 'italic' },
  mc: { position: 'absolute', right: 22, bottom: 18, flexDirection: 'row' },
  mcDot: { width: 22, height: 22, borderRadius: 11 },
  stack: { position: 'absolute', height: 14, borderBottomLeftRadius: 10, borderBottomRightRadius: 10, zIndex: -1 },
});
