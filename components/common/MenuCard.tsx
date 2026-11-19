import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Card from './Card';
import { IconName } from '../../state/Store';
import { colors } from '../../theme';

type Props = { title: string; sub: string; icon: IconName; color: string; onPress?: () => void };

/** Большая карточка меню (Search, Pay the bill, Save online) */
export default function MenuCard({ title, sub, icon, color, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [{ marginBottom: 14 }, pressed && { opacity: 0.85 }]}>
      <Card style={styles.card}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.sub}>{sub}</Text>
        </View>
        <MaterialCommunityIcons name={icon} size={56} color={color} />
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', height: 94 },
  title: { fontSize: 16, fontWeight: '600', color: colors.text },
  sub: { fontSize: 12, color: colors.muted, marginTop: 6 },
});
