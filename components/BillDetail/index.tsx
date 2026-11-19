import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import Screen from '../common/Screen';
import Illustration from '../common/Illustration';
import Card from '../common/Card';
import Button from '../common/Button';
import AccountSelect from '../common/AccountSelect';
import OtpRow, { useOtp } from '../common/OtpRow';
import { RootStackParamList } from '../../navigation/types';
import { useNav } from '../../navigation/useNav';
import { BillKind, IconName, useStore } from '../../state/Store';
import { BILL_META } from '../../lib/bills';
import { money } from '../../lib/format';
import { colors } from '../../theme';

const ICON: Record<BillKind, { icon: IconName; color: string }> = {
  electric: { icon: 'flash', color: colors.blue },
  water: { icon: 'water', color: colors.primary },
  mobile: { icon: 'cellphone', color: colors.pink },
  internet: { icon: 'wifi', color: colors.teal },
};

export default function BillDetail() {
  const navigation = useNav();
  const { params } = useRoute<RouteProp<RootStackParamList, 'BillDetail'>>();
  const { spend, addBillPayment } = useStore();
  const meta = BILL_META[params.kind];
  const total = meta.fee + meta.tax;
  const [accountId, setAccountId] = useState<string>();
  const [code, setCode] = useState('');
  const otp = useOtp();
  const ready = !!accountId && otp.check(code);

  const rows: [string, string][] = [
    ['Name', 'Jackson Maine'],
    ['Address', '403 East 4th Street,\nSanta Ana'],
    ['Phone number', '+8424599721'],
    ['Code', '#' + params.code],
    ['From', '01/10/2019'],
    ['To', '01/11/2019'],
  ];

  const pay = () => {
    const ok = spend({ accountId: accountId!, amount: total, title: meta.title.replace('bill', 'Bill'), icon: ICON[params.kind].icon, color: ICON[params.kind].color });
    if (!ok) return Alert.alert('Insufficient funds', 'Not enough balance on the selected account.');
    addBillPayment({ kind: params.kind, month: 'November', date: '19/11/2019', ok: true, amount: total, company: params.company ?? 'Capi Telecom' });
    navigation.reset({
      index: 0,
      routes: [
        { name: 'Main' },
        { name: 'Result', params: { title: 'Transaction successfully!', segments: [{ t: `You've pay your ${params.kind} bill!` }], illustration: 'success' } },
      ],
    });
  };

  return (
    <Screen title={meta.title}>
      <Illustration name="wallet" />
      <Text style={styles.period}>01/10/2019 - 01/11/2019</Text>
      <Card style={{ marginBottom: 20 }}>
        <Text style={styles.head}>All the Bills</Text>
        {rows.map(([k, v]) => (
          <View key={k} style={styles.row}>
            <Text style={styles.k}>{k}</Text>
            <Text style={[styles.v, { textAlign: 'right' }]}>{v}</Text>
          </View>
        ))}
        <View style={styles.sep} />
        <View style={styles.row}><Text style={styles.fee}>{meta.feeLabel}</Text><Text style={styles.feeV}>{money(meta.fee)}</Text></View>
        <View style={styles.row}><Text style={styles.fee}>Tax</Text><Text style={styles.feeV}>{money(meta.tax)}</Text></View>
        <View style={styles.sep} />
        <View style={styles.row}>
          <Text style={styles.total}>TOTAL</Text>
          <Text style={styles.totalV}>{money(total)}</Text>
        </View>
      </Card>

      <AccountSelect value={accountId} onChange={setAccountId} />
      <OtpRow value={code} onChange={setCode} otp={otp} disabled={!accountId} />
      <Button title={`Pay the bill`} disabled={!ready} onPress={pay} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  period: { textAlign: 'center', fontSize: 11, color: colors.muted, marginBottom: 14 },
  head: { fontSize: 13, fontWeight: '600', color: colors.text, marginBottom: 14 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  k: { fontSize: 11, color: colors.muted },
  v: { fontSize: 11, fontWeight: '700', color: colors.text, flexShrink: 1, marginLeft: 20 },
  sep: { borderTopWidth: 1, borderStyle: 'dashed', borderColor: colors.border, marginVertical: 8 },
  fee: { fontSize: 14, color: colors.muted },
  feeV: { fontSize: 14, fontWeight: '700', color: colors.primary },
  total: { fontSize: 13, fontWeight: '700', color: colors.text },
  totalV: { fontSize: 20, fontWeight: '700', color: colors.pink },
});
