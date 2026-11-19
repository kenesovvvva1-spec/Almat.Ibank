import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import Screen from '../common/Screen';
import Card from '../common/Card';
import Avatar from '../common/Avatar';
import BankCard from '../common/BankCard';
import Button from '../common/Button';
import { RootStackParamList } from '../../navigation/types';
import { useNav } from '../../navigation/useNav';
import { useStore } from '../../state/Store';
import { money } from '../../lib/format';
import { colors, radius } from '../../theme';

export default function AccountCard() {
  const navigation = useNav();
  const route = useRoute<RouteProp<RootStackParamList, 'AccountCard'>>();
  const [tab, setTab] = useState<'Account' | 'Card'>(route.params?.tab ?? 'Account');
  const { accounts, cards, user } = useStore();

  return (
    <Screen title="Account and card">
      <View style={styles.tabs}>
        {(['Account', 'Card'] as const).map((t) => (
          <Pressable key={t} onPress={() => setTab(t)} style={[styles.tab, tab === t && styles.tabOn]}>
            <Text style={[styles.tabText, tab === t && { color: colors.white }]}>{t}</Text>
          </Pressable>
        ))}
      </View>

      {tab === 'Account' ? (
        <>
          <View style={{ alignItems: 'center', marginVertical: 20 }}>
            <Avatar name={user.name} size={90} photo="me" />
            <Text style={styles.name}>{user.name}</Text>
          </View>
          {accounts.map((a) => (
            <Card key={a.id} style={{ marginBottom: 14 }}>
              <View style={styles.row}>
                <Text style={styles.accName}>{a.name}</Text>
                <Text style={styles.accName}>{a.number}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Avalable balance</Text>
                <Text style={styles.value}>{money(a.balance)}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Branch</Text>
                <Text style={styles.value}>{a.branch}</Text>
              </View>
            </Card>
          ))}
        </>
      ) : (
        <View style={{ marginTop: 16 }}>
          {cards.map((c) => (
            <View key={c.id} style={{ marginBottom: 16 }}>
              <BankCard card={c} stacked={false} onPress={() => navigation.navigate('CardDetail', { id: c.id })} />
            </View>
          ))}
          {cards.length === 0 && <Text style={styles.empty}>You have no cards yet</Text>}
          <Button title="Add card" onPress={() => navigation.navigate('AddCard')} style={{ marginTop: 8 }} />
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  tabs: { flexDirection: 'row', gap: 12 },
  tab: { flex: 1, height: 40, borderRadius: radius.md, backgroundColor: colors.disabled, alignItems: 'center', justifyContent: 'center' },
  tabOn: { backgroundColor: colors.primary },
  tabText: { fontSize: 15, color: colors.text },
  name: { color: colors.primary, fontWeight: '700', fontSize: 16, marginTop: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  accName: { fontSize: 15, fontWeight: '600', color: colors.text },
  label: { fontSize: 12, color: colors.muted },
  value: { fontSize: 12, fontWeight: '700', color: colors.primary },
  empty: { textAlign: 'center', color: colors.muted, marginVertical: 30 },
});
