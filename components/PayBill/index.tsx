import React from 'react';
import { Pressable } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Screen from '../common/Screen';
import MenuCard from '../common/MenuCard';
import { useNav } from '../../navigation/useNav';
import { BillKind, IconName } from '../../state/Store';
import { colors } from '../../theme';

const bills: { kind: BillKind; title: string; icon: IconName; color: string }[] = [
  { kind: 'electric', title: 'Electric bill', icon: 'flash', color: colors.orange },
  { kind: 'water', title: 'Water bill', icon: 'water', color: colors.blue },
  { kind: 'mobile', title: 'Mobile bill', icon: 'cellphone', color: colors.pink },
  { kind: 'internet', title: 'Internet bill', icon: 'wifi', color: colors.primary },
];

export default function PayBill() {
  const navigation = useNav();
  return (
    <Screen
      title="Pay the bill"
      right={
        <Pressable onPress={() => navigation.navigate('PaymentHistory')} hitSlop={10}>
          <MaterialCommunityIcons name="history" size={24} color={colors.text} />
        </Pressable>
      }
    >
      {bills.map((b) => (
        <MenuCard
          key={b.kind}
          title={b.title}
          sub={`Pay ${b.kind} bill this month`}
          icon={b.icon}
          color={b.color}
          onPress={() => navigation.navigate('BillCode', { kind: b.kind })}
        />
      ))}
    </Screen>
  );
}
