import React from 'react';
import Screen from '../common/Screen';
import MenuCard from '../common/MenuCard';
import { useNav } from '../../navigation/useNav';
import { colors } from '../../theme';

export default function Search() {
  const navigation = useNav();
  return (
    <Screen title="Search" showBack={false}>
      <MenuCard title="Branch" sub="Search for branch" icon="bank" color={colors.primary} onPress={() => navigation.navigate('Branch')} />
      <MenuCard title="Interest rate" sub="Search for interest rate" icon="chart-line" color={colors.blue} onPress={() => navigation.navigate('InterestRate')} />
      <MenuCard title="Exchange rate" sub="Search for exchange rate" icon="currency-usd" color={colors.orange} onPress={() => navigation.navigate('ExchangeRate')} />
      <MenuCard title="Exchange" sub="Exchange amount of money" icon="swap-horizontal" color={colors.pink} onPress={() => navigation.navigate('Exchange')} />
    </Screen>
  );
}
