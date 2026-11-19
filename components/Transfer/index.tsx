import React, { useEffect, useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Alert } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { RouteProp, useRoute } from '@react-navigation/native';
import Screen from '../common/Screen';
import Input from '../common/Input';
import Button from '../common/Button';
import Checkbox from '../common/Checkbox';
import Card from '../common/Card';
import Avatar from '../common/Avatar';
import Select from '../common/Select';
import AccountSelect from '../common/AccountSelect';
import { RootStackParamList } from '../../navigation/types';
import { useNav } from '../../navigation/useNav';
import { BenGroup, useStore } from '../../state/Store';
import { BANKS, BRANCHES } from '../../lib/banks';
import { money } from '../../lib/format';
import { colors, radius } from '../../theme';

const methods = [
  { id: 'card', label: 'Transfer via\ncard number', icon: 'credit-card' },
  { id: 'same', label: 'Transfer to\nthe same bank', icon: 'account' },
  { id: 'other', label: 'Transfer to\nanother bank', icon: 'bank' },
] as const;

const FEE = 10;

export default function Transfer() {
  const navigation = useNav();
  const { params } = useRoute<RouteProp<RootStackParamList, 'Transfer'>>();
  const { accounts, beneficiaries, getAccount } = useStore();
  const [accountId, setAccountId] = useState<string>(accounts[0].id);
  const [method, setMethod] = useState<BenGroup>('card');
  const [benId, setBenId] = useState<string>();
  const [bank, setBank] = useState<string>();
  const [branch, setBranch] = useState<string>();
  const [name, setName] = useState('');
  const [card, setCard] = useState('');
  const [amount, setAmount] = useState('');
  const [content, setContent] = useState('');
  const [save, setSave] = useState(false);

  const list = beneficiaries.filter((b) => b.group === method);

  const pick = (id: string) => {
    const b = beneficiaries.find((x) => x.id === id);
    if (!b) return;
    setBenId(id);
    setName(b.name);
    setCard(b.number);
    setMethod(b.group);
    setBank(b.bank);
    setBranch(b.branch);
  };

  useEffect(() => {
    if (params?.beneficiaryId) pick(params.beneficiaryId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params?.beneficiaryId]);

  const changeMethod = (m: BenGroup) => {
    setMethod(m);
    setBenId(undefined); setName(''); setCard(''); setBank(undefined); setBranch(undefined);
  };

  const num = parseFloat(amount.replace(',', '.'));
  const valid = name.trim() && card.trim() && num > 0 && (method !== 'other' || (bank && branch));

  const submit = () => {
    const acc = getAccount(accountId);
    if (num + FEE > acc.balance) {
      Alert.alert('Insufficient funds', `Available balance is ${money(acc.balance)} (fee ${money(FEE)} included).`);
      return;
    }
    const rows = [
      { label: 'To', value: name.trim() },
      ...(method === 'other' ? [{ label: 'Beneficiary bank', value: bank! }] : []),
      { label: 'Card number', value: card },
      { label: 'Transaction fee', value: money(FEE) },
      { label: 'Content', value: content.trim() || '—' },
      { label: 'Amount', value: money(num) },
    ];
    navigation.navigate('ConfirmTransaction', {
      accountId, amount: num, fee: FEE, rows, useOtp: true,
      record: { title: `Transfer to ${name.trim()}`, icon: 'swap-horizontal', color: colors.pink },
      success: {
        title: 'Transfer successful!',
        segments: [{ t: 'You have successfully transferred\n' }, { t: money(num), c: 'pink' }, { t: ' to ' }, { t: name.trim(), c: 'primary' }, { t: '!' }],
        illustration: 'wallet',
      },
      saveBeneficiary: save && !benId ? { name: name.trim(), number: card, group: method, bank, branch } : undefined,
    });
  };

  return (
    <Screen title="Transfer" bg={colors.screen}>
      <AccountSelect value={accountId} onChange={setAccountId} />

      <Text style={styles.section}>Choose transaction</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 20 }}>
        {methods.map((m) => (
          <Pressable key={m.id} onPress={() => changeMethod(m.id)} style={[styles.method, method === m.id && styles.methodOn]}>
            <MaterialCommunityIcons name={m.icon} size={26} color={method === m.id ? colors.white : colors.muted} />
            <Text style={[styles.methodText, method === m.id && { color: colors.white }]}>{m.label}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <View style={styles.rowBetween}>
        <Text style={styles.section}>Choose beneficiary</Text>
        <Pressable onPress={() => navigation.navigate('Beneficiary')}><Text style={styles.find}>Find beneficiary</Text></Pressable>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginVertical: 12 }}>
        <Pressable style={styles.add} onPress={() => navigation.navigate('AddBeneficiary')}>
          <Ionicons name="add" size={28} color={colors.white} />
        </Pressable>
        {list.map((b) => (
          <Pressable key={b.id} onPress={() => pick(b.id)}>
            <Card style={[styles.ben, benId === b.id && { backgroundColor: colors.primary }]}>
              <Avatar name={b.name} size={40} photo={b.photo} />
              <Text style={[styles.benName, benId === b.id && { color: colors.white }]} numberOfLines={1}>{b.name}</Text>
            </Card>
          </Pressable>
        ))}
      </ScrollView>

      <Card>
        {method === 'other' && (
          <>
            <Select placeholder="Choose bank" title="Choose beneficiary bank" value={bank} options={BANKS.map((b) => ({ value: b, label: b }))} onChange={setBank} searchable />
            <Select placeholder="Choose branch" title="Choose branch" value={branch} options={BRANCHES.map((b) => ({ value: b, label: b }))} onChange={setBranch} />
          </>
        )}
        <Input placeholder="Name" value={name} onChangeText={setName} />
        <Input placeholder="Card number" keyboardType="number-pad" value={card} onChangeText={setCard} />
        <Input placeholder="Amount" keyboardType="decimal-pad" value={amount} onChangeText={setAmount} />
        <Input placeholder="Content" value={content} onChangeText={setContent} />
        {!benId && (
          <Checkbox checked={save} onChange={setSave}>
            <Text style={styles.small}>Save to directory of beneficiary</Text>
          </Checkbox>
        )}
        <Button title="Confirm" disabled={!valid} onPress={submit} style={{ marginTop: 20 }} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { fontSize: 11, fontWeight: '600', color: colors.muted },
  method: { width: 100, height: 100, borderRadius: radius.md, backgroundColor: '#DEDDE8', marginRight: 10, marginTop: 12, padding: 10, justifyContent: 'center', alignItems: 'center' },
  methodOn: { backgroundColor: colors.primary },
  methodText: { fontSize: 10, color: colors.muted, textAlign: 'center', marginTop: 8 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between' },
  find: { fontSize: 11, color: colors.primary, fontWeight: '700' },
  add: { width: 64, height: 80, borderRadius: radius.md, backgroundColor: '#E6E3FF', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  ben: { width: 80, height: 100, marginRight: 10, alignItems: 'center', justifyContent: 'center', padding: 8 },
  benName: { fontSize: 12, color: colors.text, marginTop: 8 },
  small: { fontSize: 12, color: colors.muted },
});
