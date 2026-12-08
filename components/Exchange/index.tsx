import React, { useEffect, useState } from 'react';
import { View, Text, Pressable, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../common/Screen';
import Illustration from '../common/Illustration';
import Card from '../common/Card';
import Button from '../common/Button';
import PickerModal from '../common/PickerModal';
import { useNav } from '../../navigation/useNav';
import { colors, radius } from '../../theme';

// курс: сколько единиц валюты за 1 USD
const CUR: Record<string, { name: string; perUsd: number }> = {
  VND: { name: 'Viet Nam Dong', perUsd: 25000 },
  HKD: { name: 'Hong Kong Dollar', perUsd: 7.8 },
  USD: { name: 'Dollar', perUsd: 1 },
  KZT: { name: 'Kazakhstan Tenge', perUsd: 500 }, // запасное значение, пока не пришёл ответ API
  NTD: { name: 'Taiwan Dollar', perUsd: 31 },
  JMD: { name: 'Jamaica Dollar', perUsd: 155 },
  KRW: { name: 'Korean Won', perUsd: 1122 },
};
const options = Object.entries(CUR).map(([k, v]) => ({ value: k, label: `${k} ( ${v.name} )` }));

const fmt = (n: number) => (Number.isFinite(n) ? String(Math.round(n * 100) / 100) : '');

export default function Exchange() {
  const navigation = useNav();
  // начальные курсы — запасные; после ответа API заменяются живыми
  const [cur, setCur] = useState(CUR);
  useEffect(() => {
    fetch('https://open.er-api.com/v6/latest/USD')
      .then((r) => r.json())
      .then((d) => {
        if (!d?.rates) return;
        setCur((prev) =>
          Object.fromEntries(
            Object.entries(prev).map(([k, v]) => [k, d.rates[k] ? { ...v, perUsd: d.rates[k] } : v]),
          ),
        );
      })
      .catch(() => undefined); // нет интернета — остаются запасные курсы
  }, []);

  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('KRW');
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [picker, setPicker] = useState<'from' | 'to' | null>(null);

  const rate = cur[to].perUsd / cur[from].perUsd;
  const convertAB = (v: string, r = rate) => { setA(v); setB(v ? fmt(parseFloat(v) * r) : ''); };
  const convertBA = (v: string) => { setB(v); setA(v ? fmt(parseFloat(v) / rate) : ''); };

  const choose = (code: string) => {
    const f = picker === 'from' ? code : from;
    const t = picker === 'to' ? code : to;
    if (picker === 'from') setFrom(code); else setTo(code);
    const r = cur[t].perUsd / cur[f].perUsd;
    if (a) setB(fmt(parseFloat(a) * r));
    setPicker(null);
  };

  const swap = () => {
    setFrom(to); setTo(from);
    const r = cur[from].perUsd / cur[to].perUsd;
    if (a) setB(fmt(parseFloat(a) * r));
  };

  const valid = parseFloat(a) > 0 && from !== to;

  const Row = ({ code, value, onChange, side }: { code: string; value: string; onChange: (v: string) => void; side: 'from' | 'to' }) => (
    <View style={styles.field}>
      <TextInput value={value} onChangeText={onChange} placeholder="Amount" placeholderTextColor={colors.muted} keyboardType="decimal-pad" style={styles.input} />
      <Pressable style={styles.cur} onPress={() => setPicker(side)}>
        <Text style={styles.curText}>{code}</Text>
        <Ionicons name="swap-vertical" size={14} color={colors.muted} />
      </Pressable>
    </View>
  );

  return (
    <Screen title="Exchange">
      <Illustration name="exchange" />
      <Card style={{ padding: 20 }}>
        <Text style={styles.label}>From</Text>
        <Row code={from} value={a} onChange={convertAB} side="from" />
        <Pressable onPress={swap} style={styles.swap} hitSlop={10}>
          <Ionicons name="arrow-down" size={22} color={colors.primary} />
          <Ionicons name="arrow-up" size={22} color={colors.pink} />
        </Pressable>
        <Text style={styles.label}>To</Text>
        <Row code={to} value={b} onChange={convertBA} side="to" />
        <View style={styles.rateRow}>
          <Text style={styles.rateLabel}>Currency rate</Text>
          <Text style={styles.rateValue}>1 {from} = {fmt(rate)} {to}</Text>
        </View>
        <Button
          title="Exchange"
          disabled={!valid}
          onPress={() =>
            navigation.replace('Result', {
              title: 'Exchange successful!',
              segments: [{ t: `${a} ${from}`, c: 'pink' }, { t: ' = ' }, { t: `${b} ${to}`, c: 'primary' }],
              illustration: 'exchange',
            })
          }
        />
      </Card>
      <PickerModal
        visible={picker !== null}
        title="Select the currency"
        options={options}
        selected={picker === 'from' ? from : to}
        onSelect={choose}
        onClose={() => setPicker(null)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 11, fontWeight: '600', color: colors.muted, marginBottom: 8 },
  field: { flexDirection: 'row', height: 44, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, alignItems: 'center', backgroundColor: colors.white },
  input: { flex: 1, paddingHorizontal: 14, fontSize: 14, color: colors.text, height: '100%' },
  cur: { flexDirection: 'row', alignItems: 'center', gap: 6, height: '100%', paddingHorizontal: 12, borderLeftWidth: 1, borderLeftColor: colors.border },
  curText: { fontSize: 13, color: colors.muted },
  swap: { flexDirection: 'row', justifyContent: 'center', marginVertical: 12 },
  rateRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 14 },
  rateLabel: { fontSize: 12, color: colors.primary },
  rateValue: { fontSize: 12, color: colors.text },
});
