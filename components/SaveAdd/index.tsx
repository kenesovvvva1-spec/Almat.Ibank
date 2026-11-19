import React, { useState } from 'react';
import { Text, StyleSheet, Alert } from 'react-native';
import Screen from '../common/Screen';
import Illustration from '../common/Illustration';
import Card from '../common/Card';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';
import AccountSelect from '../common/AccountSelect';
import { useNav } from '../../navigation/useNav';
import { useStore } from '../../state/Store';
import { TERMS, MIN_DEPOSIT, fmtDate, addMonths } from '../../lib/deposit';
import { colors } from '../../theme';

export default function SaveAdd() {
  const navigation = useNav();
  const { spend, addDeposit, getAccount } = useStore();
  const [accountId, setAccountId] = useState<string>();
  const [term, setTerm] = useState<string>();
  const [amount, setAmount] = useState('');

  const t = TERMS.find((x) => String(x.months) === term);
  const num = parseFloat(amount.replace(',', '.'));
  const valid = accountId && t && num >= MIN_DEPOSIT;

  const submit = () => {
    const acc = getAccount(accountId!);
    const ok = spend({ accountId: acc.id, amount: num, title: 'Save online', icon: 'piggy-bank', color: colors.primary });
    if (!ok) return Alert.alert('Insufficient funds', 'Not enough balance on the selected account.');
    const now = new Date();
    addDeposit({ account: acc.number, from: fmtDate(now), to: fmtDate(addMonths(now, t!.months)), months: t!.months, rate: t!.rate, amount: num });
    navigation.replace('Result', {
      title: 'Save online successfully!',
      segments: [{ t: 'Congratulations!\nYou have save money online successfully!' }],
      illustration: 'piggy',
    });
  };

  return (
    <Screen title="Add">
      <Illustration name="piggy" />
      <Card style={{ padding: 20 }}>
        <AccountSelect value={accountId} onChange={setAccountId} />
        <Select
          placeholder="Choose time deposit"
          title="Choose time deposit"
          value={term}
          onChange={setTerm}
          options={TERMS.map((x) => ({ value: String(x.months), label: `${x.months} months ( Interest rate ${x.rate}% )` }))}
          style={t && { marginBottom: 6 }}
        />
        {t && <Text style={styles.rate}>Interest rate {t.rate}% / {t.months} months</Text>}
        <Input placeholder={`Amount (At least $${MIN_DEPOSIT})`} keyboardType="decimal-pad" value={amount} onChangeText={setAmount} />
        {!!amount && num < MIN_DEPOSIT && <Text style={styles.err}>Minimum deposit is ${MIN_DEPOSIT}</Text>}
        <Button title="Verify" disabled={!valid} onPress={submit} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  rate: { fontSize: 11, fontWeight: '700', color: colors.primary, marginBottom: 16, marginLeft: 4 },
  err: { fontSize: 11, color: colors.pink, marginTop: -10, marginBottom: 12, marginLeft: 4 },
});
