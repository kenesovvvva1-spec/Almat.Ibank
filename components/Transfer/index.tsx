import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import ScreenHeader from '../common/ScreenHeader';
import Input from '../common/Input';
import Button from '../common/Button';
import Checkbox from '../common/Checkbox';
import Card from '../common/Card';
import Avatar from '../common/Avatar';
import { colors, radius } from '../../theme';

const methods = [
  { id: 'card', label: 'Transfer via\ncard number', icon: 'credit-card' },
  { id: 'same', label: 'Transfer to\nthe same bank', icon: 'account' },
  { id: 'other', label: 'Transfer to\nanother bank', icon: 'bank' },
] as const;

const beneficiaries = ['Emma', 'Justin', 'Olivia', 'Liam'];

export default function Transfer() {
  const [method, setMethod] = useState<string>('card');
  const [name, setName] = useState('');
  const [card, setCard] = useState('');
  const [amount, setAmount] = useState('');
  const [content, setContent] = useState('');
  const [save, setSave] = useState(false);
  const valid = name && card && amount;

  return (
    <View style={styles.root}>
      <ScreenHeader title="Transfer" />
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View style={styles.select}>
          <Text style={styles.selectText}>Choose account / card</Text>
          <Ionicons name="swap-vertical" size={16} color={colors.muted} />
        </View>

        <Text style={styles.section}>Choose transaction</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 20 }}>
          {methods.map((m) => (
            <Pressable
              key={m.id}
              onPress={() => setMethod(m.id)}
              style={[styles.method, method === m.id && styles.methodOn]}
            >
              <MaterialCommunityIcons name={m.icon} size={26} color={method === m.id ? colors.white : colors.muted} />
              <Text style={[styles.methodText, method === m.id && { color: colors.white }]}>{m.label}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.rowBetween}>
          <Text style={styles.section}>Choose beneficiary</Text>
          <Text style={styles.find}>Find beneficiary</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginVertical: 12 }}>
          <View style={styles.add}><Ionicons name="add" size={28} color={colors.white} /></View>
          {beneficiaries.map((b) => (
            <Card key={b} style={styles.ben}>
              <Avatar name={b} size={40} />
              <Text style={styles.benName}>{b}</Text>
            </Card>
          ))}
        </ScrollView>

        <Card>
          <Input placeholder="Name" value={name} onChangeText={setName} />
          <Input placeholder="Card number" keyboardType="number-pad" value={card} onChangeText={setCard} />
          <Input placeholder="Amount" keyboardType="decimal-pad" value={amount} onChangeText={setAmount} />
          <Input placeholder="Content" value={content} onChangeText={setContent} />
          <Checkbox checked={save} onChange={setSave}>
            <Text style={styles.small}>Save to directory of beneficiary</Text>
          </Checkbox>
          <Button title="Confirm" disabled={!valid} style={{ marginTop: 20 }} />
        </Card>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.screen },
  select: { height: 40, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, backgroundColor: colors.white, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
  selectText: { fontSize: 13, color: colors.muted },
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
