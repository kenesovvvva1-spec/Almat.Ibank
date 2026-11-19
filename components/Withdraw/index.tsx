import React, { useState } from 'react';
import { Alert } from 'react-native';
import Screen from '../common/Screen';
import Illustration from '../common/Illustration';
import Input, { Label } from '../common/Input';
import AccountSelect from '../common/AccountSelect';
import Chips from '../common/Chips';
import Button from '../common/Button';
import { useNav } from '../../navigation/useNav';
import { useStore } from '../../state/Store';
import { money } from '../../lib/format';
import { colors } from '../../theme';

const AMOUNTS = ['$10', '$50', '$100', '$150', '$200', 'Other'];

export default function Withdraw() {
  const navigation = useNav();
  const { spend } = useStore();
  const [accountId, setAccountId] = useState<string>();
  const [phone, setPhone] = useState('');
  const [chip, setChip] = useState<string>();
  const [other, setOther] = useState('');

  const amount = chip === 'Other' ? parseFloat(other) : chip ? parseInt(chip.slice(1), 10) : NaN;
  const valid = accountId && phone.replace(/\D/g, '').length >= 6 && amount > 0;

  const submit = () => {
    const ok = spend({ accountId: accountId!, amount, title: 'Withdraw', icon: 'atm', color: colors.blue });
    if (!ok) return Alert.alert('Insufficient funds', 'Not enough balance on the selected account.');
    navigation.replace('Result', {
      title: 'Successful withdrawal!',
      segments: [{ t: `You have successfully withdrawn ${money(amount)}!\nPlease check the balance in the card management section.` }],
      illustration: 'wallet',
    });
  };

  return (
    <Screen title="Withdraw">
      <Illustration name="wallet" />
      <AccountSelect value={accountId} onChange={setAccountId} />
      <Input placeholder="Phone number" keyboardType="phone-pad" value={phone} onChangeText={setPhone} />
      <Label>Choose amount</Label>
      <Chips options={AMOUNTS} value={chip} onChange={setChip} />
      {chip === 'Other' && (
        <Input placeholder="Amount" keyboardType="decimal-pad" value={other} onChangeText={setOther} />
      )}
      <Button title="Verify" disabled={!valid} onPress={submit} />
    </Screen>
  );
}
