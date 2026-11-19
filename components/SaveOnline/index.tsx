import React from 'react';
import Screen from '../common/Screen';
import MenuCard from '../common/MenuCard';
import { useNav } from '../../navigation/useNav';
import { colors } from '../../theme';

export default function SaveOnline() {
  const navigation = useNav();
  return (
    <Screen title="Save online">
      <MenuCard title="Add" sub="Add new save online account" icon="piggy-bank" color={colors.pink} onPress={() => navigation.navigate('SaveAdd')} />
      <MenuCard title="Management" sub="Manage your save online account" icon="chart-areaspline" color={colors.primary} onPress={() => navigation.navigate('SaveManagement')} />
    </Screen>
  );
}
