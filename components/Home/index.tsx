import React from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNav } from '../../navigation/useNav';
import { RootStackParamList } from '../../navigation/types';
import BankCard from '../common/BankCard';
import Avatar from '../common/Avatar';
import FocusStatusBar from '../common/FocusStatusBar';
import { IconName, useStore } from '../../state/Store';
import { colors, radius, shadow } from '../../theme';

type Tile = { label: string; icon: IconName; color: string; route: keyof RootStackParamList };

const tiles: Tile[] = [
  { label: 'Account\nand Card', icon: 'wallet', color: colors.primary, route: 'AccountCard' },
  { label: 'Transfer', icon: 'swap-horizontal-bold', color: colors.pink, route: 'Transfer' },
  { label: 'Withdraw', icon: 'atm', color: colors.blue, route: 'Withdraw' },
  { label: 'Mobile\nprepaid', icon: 'cellphone-text', color: colors.orange, route: 'MobilePrepaid' },
  { label: 'Pay the\nbill', icon: 'receipt', color: colors.teal, route: 'PayBill' },
  { label: 'Save\nonline', icon: 'piggy-bank', color: colors.primary, route: 'SaveOnline' },
  { label: 'Credit\ncard', icon: 'credit-card', color: '#FF7A1A', route: 'CreditCard' },
  { label: 'Transaction\nreport', icon: 'file-chart', color: colors.primary, route: 'TransactionReport' },
  { label: 'Beneficiary', icon: 'contacts', color: colors.pink, route: 'Beneficiary' },
];

export default function Home() {
  const navigation = useNav();
  const insets = useSafeAreaInsets();
  const { user, cards, messages } = useStore();
  const unread = messages.filter((m) => m.unread).length;

  return (
    <View style={styles.root}>
      <FocusStatusBar light />
      <View style={[styles.top, { paddingTop: insets.top + 12 }]}>
        <Avatar name={user.name} size={50} photo="me" />
        <Text style={styles.hi} numberOfLines={1}>Hi, {user.name}</Text>
        <Pressable onPress={() => navigation.navigate('Main', { screen: 'Message' })} hitSlop={10}>
          <Ionicons name="notifications" size={26} color={colors.white} />
          {unread > 0 && <View style={styles.badge}><Text style={styles.badgeText}>{unread}</Text></View>}
        </Pressable>
      </View>

      <ScrollView style={styles.sheet} contentContainerStyle={{ padding: 24 }} showsVerticalScrollIndicator={false}>
        {cards[0] ? (
          <BankCard card={cards[0]} onPress={() => navigation.navigate('CardDetail', { id: cards[0].id })} />
        ) : (
          <Pressable style={styles.noCard} onPress={() => navigation.navigate('AddCard')}>
            <Ionicons name="add" size={28} color={colors.primary} />
            <Text style={{ color: colors.primary, marginTop: 4 }}>Add card</Text>
          </Pressable>
        )}
        <View style={styles.grid}>
          {tiles.map((t) => (
            <Pressable
              key={t.label}
              style={({ pressed }) => [styles.tile, pressed && { opacity: 0.8 }]}
              onPress={() => navigation.navigate(t.route as any)}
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
  noCard: { height: 190, borderRadius: radius.md, borderWidth: 1, borderStyle: 'dashed', borderColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginBottom: 18 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 16 },
  tile: { width: '31%', aspectRatio: 1, backgroundColor: colors.white, borderRadius: radius.lg, alignItems: 'center', justifyContent: 'center', marginBottom: 16, ...shadow },
  tileText: { fontSize: 12, color: colors.muted, textAlign: 'center', marginTop: 10 },
});
