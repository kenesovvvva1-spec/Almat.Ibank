import React from 'react';
import { Text, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import Select from './Select';
import { useStore } from '../../state/Store';
import { money } from '../../lib/format';
import { colors } from '../../theme';

type Props = { value?: string; onChange: (id: string) => void; style?: StyleProp<ViewStyle> };

/** Выбор счёта/карты + строка «Available balance» */
export default function AccountSelect({ value, onChange, style }: Props) {
  const { accounts } = useStore();
  const acc = accounts.find((a) => a.id === value);
  return (
    <>
      <Select
        placeholder="Choose account/ card"
        title="Choose account:"
        value={value}
        onChange={onChange}
        options={accounts.map((a) => ({ value: a.id, label: a.number }))}
        style={[acc && { marginBottom: 6 }, style]}
      />
      {acc && <Text style={styles.bal}>Available balance : {money(acc.balance)}</Text>}
    </>
  );
}

const styles = StyleSheet.create({
  bal: { fontSize: 11, fontWeight: '700', color: colors.primary, marginBottom: 16, marginLeft: 4 },
});
