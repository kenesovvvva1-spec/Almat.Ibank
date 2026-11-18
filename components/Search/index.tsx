import React from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, TabParamList } from '../../navigation/types';
import ScreenHeader from '../common/ScreenHeader';
import Card from '../common/Card';
import { colors } from '../../theme';

type Props = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'Search'>,
  NativeStackScreenProps<RootStackParamList>
>;

const items = [
  { title: 'Branch', sub: 'Search for branch', icon: 'bank', color: colors.primary, route: undefined },
  { title: 'Interest rate', sub: 'Search for interest rate', icon: 'chart-line', color: colors.blue, route: undefined },
  { title: 'Exchange rate', sub: 'Search for exchange rate', icon: 'currency-usd', color: colors.orange, route: 'ExchangeRate' },
  { title: 'Exchange', sub: 'Exchange amount of money', icon: 'swap-horizontal', color: colors.pink, route: undefined },
] as const;

export default function Search({ navigation }: Props) {
  return (
    <View style={styles.root}>
      <ScreenHeader title="Search" showBack={false} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 14 }}>
        {items.map((it) => (
          <Pressable key={it.title} onPress={() => it.route && navigation.navigate(it.route)}>
            <Card style={styles.card}>
              <View style={{ flex: 1 }}>
                <Text style={styles.title}>{it.title}</Text>
                <Text style={styles.sub}>{it.sub}</Text>
              </View>
              <MaterialCommunityIcons name={it.icon} size={56} color={it.color} />
            </Card>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },
  card: { flexDirection: 'row', alignItems: 'center', height: 94 },
  title: { fontSize: 16, fontWeight: '600', color: colors.text },
  sub: { fontSize: 12, color: colors.muted, marginTop: 6 },
});
