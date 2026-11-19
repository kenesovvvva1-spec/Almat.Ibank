import React from 'react';
import { View, Text, Pressable, StyleSheet, Alert } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import Screen from '../common/Screen';
import { RootStackParamList } from '../../navigation/types';
import { useNav } from '../../navigation/useNav';
import { useStore } from '../../state/Store';
import { money } from '../../lib/format';
import { colors } from '../../theme';

export default function CardDetail() {
  const navigation = useNav();
  const { params } = useRoute<RouteProp<RootStackParamList, 'CardDetail'>>();
  const { cards, removeCard, user } = useStore();
  const card = cards.find((c) => c.id === params.id);
  if (!card) return null;

  const rows: [string, string][] = [
    ['Name', user.name],
    ['Card number', '**** **** ' + card.number.slice(-4)],
    ['Valid from', card.validFrom],
    ['Good thru', card.goodThru],
    ['Available balance', money(card.balance)],
  ];

  const del = () =>
    Alert.alert('Delete card', 'Are you sure you want to delete this card?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => { removeCard(card.id); navigation.goBack(); } },
    ]);

  return (
    <Screen title="Card" contentStyle={{ paddingHorizontal: 20 }}>
      {rows.map(([k, v]) => (
        <View key={k} style={styles.row}>
          <Text style={styles.k}>{k}</Text>
          <Text style={styles.v}>{v}</Text>
        </View>
      ))}
      <Pressable onPress={del} style={{ alignSelf: 'center', marginTop: 120, padding: 10 }}>
        <Text style={{ color: colors.pink, fontSize: 15 }}>Delete card</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#EEEDF5' },
  k: { fontSize: 14, color: colors.muted },
  v: { fontSize: 14, fontWeight: '700', color: colors.primary },
});
