import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Screen from '../common/Screen';
import BankCard from '../common/BankCard';
import Card from '../common/Card';
import Button from '../common/Button';
import AccountSelect from '../common/AccountSelect';
import OtpRow, { useOtp } from '../common/OtpRow';
import { useNav } from '../../navigation/useNav';
import { useStore } from '../../state/Store';
import { money } from '../../lib/format';
import { colors } from '../../theme';

export default function CreditCard() {
  const navigation = useNav();
  const { cards, purchases, clearPurchases, spend } = useStore();
  const [accountId, setAccountId] = useState<string>();
  const [code, setCode] = useState('');
  const otp = useOtp();
  const total = purchases.reduce((s, p) => s + p.amount, 0);
  const ready = !!accountId && total > 0 && otp.check(code);

  const pay = () => {
    const ok = spend({ accountId: accountId!, amount: total, title: 'Credit card payment', icon: 'credit-card', color: colors.orange });
    if (!ok) return Alert.alert('Insufficient funds', 'Not enough balance on the selected account.');
    clearPurchases();
    navigation.replace('Result', {
      title: 'Transaction successfully!',
      segments: [{ t: 'You have successfully traded!' }],
      illustration: 'success',
    });
  };

  return (
    <Screen title="Credit card" dark>
      <BankCard card={cards[0]} />
      <Card style={{ marginTop: 6, padding: 0, overflow: 'hidden' }}>
        <View style={{ padding: 16, paddingBottom: 4 }}>
          {purchases.map((p) => (
            <View key={p.id} style={styles.item}>
              <View style={[styles.icon, { backgroundColor: p.color }]}>
                <MaterialCommunityIcons name={p.icon} size={18} color={colors.white} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.title}>{p.title}</Text>
                <Text style={styles.sub}>{p.date}</Text>
              </View>
              <Text style={styles.amount}>- {money(p.amount)}</Text>
            </View>
          ))}
          {purchases.length === 0 && <Text style={styles.empty}>No purchases to pay</Text>}
        </View>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>TOTAL</Text>
          <Text style={styles.totalValue}>-{money(total)}</Text>
        </View>
      </Card>

      <View style={{ height: 20 }} />
      <AccountSelect value={accountId} onChange={setAccountId} />
      <OtpRow value={code} onChange={setCode} otp={otp} disabled={!accountId || total === 0} />
      <Button title="Pay" disabled={!ready} onPress={pay} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  item: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 },
  icon: { width: 36, height: 36, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 14, color: colors.text },
  sub: { fontSize: 10, color: colors.muted },
  amount: { fontSize: 14, fontWeight: '600', color: colors.pink },
  empty: { textAlign: 'center', color: colors.muted, paddingVertical: 20 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderTopWidth: 1, borderTopColor: '#EEEDF5' },
  totalLabel: { fontSize: 13, fontWeight: '700', color: colors.text },
  totalValue: { fontSize: 20, fontWeight: '700', color: colors.pink },
});
