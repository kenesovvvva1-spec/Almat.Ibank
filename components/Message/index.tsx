import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Screen from '../common/Screen';
import Card from '../common/Card';
import { useNav } from '../../navigation/useNav';
import { useStore } from '../../state/Store';
import { colors } from '../../theme';

export default function Message() {
  const navigation = useNav();
  const { messages, markRead } = useStore();
  return (
    <Screen title="Message" showBack={false}>
      {messages.map((m) => {
        const last = m.thread[m.thread.length - 1];
        return (
          <Pressable
            key={m.id}
            style={{ marginBottom: 12 }}
            onPress={() => { markRead(m.id); navigation.navigate('Chat', { id: m.id }); }}
          >
            <Card style={styles.card}>
              <View style={[styles.icon, { backgroundColor: m.color }]}>
                <MaterialCommunityIcons name={m.icon} size={22} color={colors.white} />
              </View>
              <View style={{ flex: 1 }}>
                <View style={styles.row}>
                  <Text style={[styles.title, m.unread && { fontWeight: '700' }]}>{m.title}</Text>
                  <Text style={styles.date}>{m.date}</Text>
                </View>
                <Text style={styles.text} numberOfLines={1}>{last.text}</Text>
              </View>
              {m.unread && <View style={styles.dot} />}
            </Card>
          </Pressable>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12 },
  icon: { width: 40, height: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  title: { fontSize: 15, fontWeight: '500', color: colors.text },
  date: { fontSize: 11, color: colors.muted },
  text: { fontSize: 11, color: colors.muted, marginTop: 4 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.pink },
});
