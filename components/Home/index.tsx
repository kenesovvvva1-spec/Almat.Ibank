import React from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RootStackParamList, TabParamList } from '../../navigation/types';
import BankCard from '../common/BankCard';
import Avatar from '../common/Avatar';
import { colors, radius, shadow } from '../../theme';

type Props = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'Home'>,
  NativeStackScreenProps<RootStackParamList>
>;

type Tile = {
  label: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  color: string;
  route?: keyof RootStackParamList;
};

const tiles: Tile[] = [
  { label: 'Account\nand Card', icon: 'wallet', color: colors.primary, route: 'AccountCard' },
  { label: 'Transfer', icon: 'swap-horizontal-bold', color: colors.pink, route: 'Transfer' },
  { label: 'Withdraw', icon: 'atm', color: colors.blue },
  { label: 'Mobile\nprepaid', icon: 'cellphone-text', color: colors.orange },
  { label: 'Pay the\nbill', icon: 'receipt', color: colors.teal, route: 'PayBill' },
  { label: 'Save\nonline', icon: 'piggy-bank', color: colors.primary },
  { label: 'Credit\ncard', icon: 'credit-card', color: '#FF7A1A' },
  { label: 'Transaction\nreport', icon: 'file-chart', color: colors.primary, route: 'TransactionReport' },
  { label: 'Beneficiary', icon: 'contacts', color: colors.pink },
];

export default function Home({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.root}>
      <View style={[styles.top, { paddingTop: insets.top + 12 }]}>
        <Avatar name="Push Puttichai" size={50} />
        <Text style={styles.hi}>Hi, Push Puttichai</Text>
        <View>
          <Ionicons name="notifications" size={26} color={colors.white} />
          <View style={styles.badge}><Text style={styles.badgeText}>3</Text></View>
        </View>
      </View>

      <ScrollView style={styles.sheet} contentContainerStyle={{ padding: 24 }}>
        <BankCard />
        <View style={styles.grid}>
          {tiles.map((t) => (
            <Pressable
              key={t.label}
              style={styles.tile}
              onPress={() => t.route && navigation.navigate(t.route as any)}
            >
              <MaterialCommunityIcons name={t.icon} size={30} color={t.color} />
              <Text style={styles.tileText}>{t.label}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.primary },
  top: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24, paddingBottom: 20 },
  hi: { flex: 1, color: colors.white, fontSize: 16, marginLeft: 16 },
  badge: { position: 'absolute', top: -4, right: -6, backgroundColor: colors.pink, borderRadius: 9, minWidth: 18, height: 18, alignItems: 'center', justifyContent: 'center' },
  badgeText: { color: colors.white, fontSize: 10, fontWeight: '700' },
  sheet: { flex: 1, backgroundColor: colors.white, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 16 },
  tile: { width: '31%', aspectRatio: 1, backgroundColor: colors.white, borderRadius: radius.lg, alignItems: 'center', justifyContent: 'center', marginBottom: 16, ...shadow },
  tileText: { fontSize: 12, color: colors.muted, textAlign: 'center', marginTop: 10 },
});
