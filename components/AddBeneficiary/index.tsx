import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Screen from '../common/Screen';
import Card from '../common/Card';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';
import Avatar from '../common/Avatar';
import { useNav } from '../../navigation/useNav';
import { BenGroup, useStore } from '../../state/Store';
import { BANKS, BRANCHES } from '../../lib/banks';
import { colors, radius } from '../../theme';

const methods = [
  { id: 'card', label: 'Transfer via\ncard number', icon: 'credit-card' },
  { id: 'same', label: 'Transfer to\nthe same bank', icon: 'account' },
  { id: 'other', label: 'Transfer to\nanother bank', icon: 'bank' },
] as const;

export default function AddBeneficiary() {
  const navigation = useNav();
  const { addBeneficiary } = useStore();
  const [method, setMethod] = useState<BenGroup>('other');
  const [bank, setBank] = useState<string>();
  const [branch, setBranch] = useState<string>();
  const [name, setName] = useState('');
  const [number, setNumber] = useState('');
  const valid = name.trim() && number.trim() && (method !== 'other' || (bank && branch));

  return (
    <Screen title="Add new" bg={colors.screen}>
      <View style={{ alignItems: 'center', marginVertical: 8 }}>
        {name.trim() ? (
          <Avatar name={name} size={110} />
        ) : (
          <View style={styles.placeholder}>
            <MaterialCommunityIcons name="account" size={64} color={colors.border} />
          </View>
        )}
        <Text style={styles.title}>{name.trim() || 'New beneficiary'}</Text>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16, flexGrow: 0 }}>
        {methods.map((m) => {
          const on = method === m.id;
          return (
            <Pressable key={m.id} onPress={() => setMethod(m.id)} style={[styles.method, on && styles.methodOn]}>
              <MaterialCommunityIcons name={m.icon} size={26} color={on ? colors.white : colors.muted} />
              <Text style={[styles.methodText, on && { color: colors.white }]}>{m.label}</Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <Card style={{ padding: 20 }}>
        {method === 'other' && (
          <>
            <Select placeholder="Choose bank" title="Choose beneficiary bank" value={bank} options={BANKS.map((b) => ({ value: b, label: b }))} onChange={setBank} searchable />
            <Select placeholder="Choose branch" value={branch} options={BRANCHES.map((b) => ({ value: b, label: b }))} onChange={setBranch} />
          </>
        )}
        <Input placeholder="Transaction name" value={name} onChangeText={setName} />
        <Input placeholder="Card number" keyboardType="number-pad" value={number} onChangeText={setNumber} />
        <Button
          title="Save to directory"
          disabled={!valid}
          onPress={() => { addBeneficiary({ name: name.trim(), number: number.trim(), group: method, bank, branch }); navigation.goBack(); }}
        />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  placeholder: { width: 110, height: 110, borderRadius: 55, backgroundColor: '#F0EFF9', alignItems: 'center', justifyContent: 'center' },
  title: { color: colors.primary, fontWeight: '700', fontSize: 16, marginTop: 10 },
  method: { width: 100, height: 100, borderRadius: radius.md, backgroundColor: '#DEDDE8', marginRight: 10, padding: 10, justifyContent: 'center', alignItems: 'center' },
  methodOn: { backgroundColor: colors.orange },
  methodText: { fontSize: 10, color: colors.muted, textAlign: 'center', marginTop: 8 },
});
