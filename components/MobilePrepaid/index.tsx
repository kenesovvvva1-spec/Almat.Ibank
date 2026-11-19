import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../common/Screen';
import Input, { Label } from '../common/Input';
import AccountSelect from '../common/AccountSelect';
import Chips from '../common/Chips';
import Button from '../common/Button';
import Card from '../common/Card';
import Avatar from '../common/Avatar';
import { useNav } from '../../navigation/useNav';
import { useStore } from '../../state/Store';
import { money } from '../../lib/format';
import { colors, radius } from '../../theme';

const AMOUNTS = ['$10', '$20', '$30'];

export default function MobilePrepaid() {
  const navigation = useNav();
  const { beneficiaries, getAccount } = useStore();
  const [accountId, setAccountId] = useState<string>();
  const [benId, setBenId] = useState<string>();
  const [phone, setPhone] = useState('');
  const [chip, setChip] = useState<string>();

  const amount = chip ? parseInt(chip.slice(1), 10) : 0;
  const valid = accountId && phone.replace(/\D/g, '').length >= 6 && amount > 0;

  const submit = () => {
    const acc = getAccount(accountId!);
    navigation.navigate('ConfirmTransaction', {
      accountId: acc.id, amount, useOtp: false,
      rows: [{ label: 'To', value: phone }, { label: 'Amount', value: money(amount) }],
      record: { title: 'Mobile prepaid', icon: 'cellphone', color: colors.orange },
      success: { title: 'Payment success!', segments: [{ t: 'You have successfully paid mobile prepaid!' }], illustration: 'success' },
    });
  };

  return (
    <Screen title="Mobile prepaid">
      <AccountSelect value={accountId} onChange={setAccountId} />

      <View style={styles.rowBetween}>
        <Label>Directory</Label>
        <Pressable onPress={() => navigation.navigate('Beneficiary')}><Text style={styles.find}>Find beneficiary</Text></Pressable>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }}>
        <Pressable style={styles.add} onPress={() => navigation.navigate('AddBeneficiary')}>
          <Ionicons name="add" size={28} color={colors.border} />
        </Pressable>
        {beneficiaries.slice(0, 8).map((b) => (
          <Pressable key={b.id} onPress={() => { setBenId(b.id); setPhone(b.number); }}>
            <Card style={[styles.ben, benId === b.id && { backgroundColor: colors.primary }]}>
              <Avatar name={b.name} size={40} photo={b.photo} />
              <Text style={[styles.benName, benId === b.id && { color: colors.white }]} numberOfLines={1}>{b.name}</Text>
            </Card>
          </Pressable>
        ))}
      </ScrollView>

      <Input label="Phone number" placeholder="Phone number" keyboardType="phone-pad" value={phone} onChangeText={(t) => { setPhone(t); setBenId(undefined); }} />
      <Label>Choose amount</Label>
      <Chips options={AMOUNTS} value={chip} onChange={setChip} />
      <Button title="Confirm" disabled={!valid} onPress={submit} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between' },
  find: { fontSize: 11, color: colors.primary, fontWeight: '700' },
  add: { width: 64, height: 90, borderRadius: radius.md, backgroundColor: '#F0EFF9', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  ben: { width: 80, height: 90, marginRight: 10, alignItems: 'center', justifyContent: 'center', padding: 8 },
  benName: { fontSize: 12, color: colors.text, marginTop: 8 },
});
