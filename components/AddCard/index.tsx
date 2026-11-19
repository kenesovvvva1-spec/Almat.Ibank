import React, { useState } from 'react';
import { Text } from 'react-native';
import Screen from '../common/Screen';
import Card from '../common/Card';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';
import { useNav } from '../../navigation/useNav';
import { useStore } from '../../state/Store';

export default function AddCard() {
  const navigation = useNav();
  const { addCard, user } = useStore();
  const [holder, setHolder] = useState(user.name);
  const [number, setNumber] = useState('');
  const [variant, setVariant] = useState<'blue' | 'orange'>('blue');
  const [thru, setThru] = useState('');
  const digits = number.replace(/\D/g, '');
  const valid = holder.trim() && digits.length === 16 && /^\d{2}\/\d{2}$/.test(thru);

  const fmt = (t: string) => t.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ');

  return (
    <Screen title="Add card">
      <Card style={{ padding: 20 }}>
        <Input label="Card holder" placeholder="Name on card" value={holder} onChangeText={setHolder} />
        <Input label="Card number" placeholder="0000 0000 0000 0000" keyboardType="number-pad" value={number} onChangeText={(t) => setNumber(fmt(t))} />
        <Input label="Good thru (MM/YY)" placeholder="10/25" keyboardType="number-pad" maxLength={5} value={thru}
          onChangeText={(t) => { const d = t.replace(/\D/g, '').slice(0, 4); setThru(d.length > 2 ? d.slice(0, 2) + '/' + d.slice(2) : d); }} />
        <Select
          placeholder="Card type"
          value={variant}
          onChange={(v) => setVariant(v as 'blue' | 'orange')}
          options={[{ value: 'blue', label: 'VISA' }, { value: 'orange', label: 'Mastercard' }]}
        />
        <Button
          title="Add card"
          disabled={!valid}
          onPress={() => {
            addCard({
              holder: holder.trim(), type: 'Amazon Platinium',
              number: `${digits.slice(0, 4)} •••• •••• ${digits.slice(-4)}`,
              balance: 0, variant, validFrom: '11/19', goodThru: thru,
            });
            navigation.goBack();
          }}
        />
      </Card>
    </Screen>
  );
}
