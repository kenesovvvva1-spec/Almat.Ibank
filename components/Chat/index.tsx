import React, { useRef, useState, useEffect } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RouteProp, useRoute } from '@react-navigation/native';
import Screen from '../common/Screen';
import { RootStackParamList } from '../../navigation/types';
import { useStore } from '../../state/Store';
import { colors, radius } from '../../theme';

/** подсвечивает 5+ цифр подряд (коды, телефоны) как в макете */
function Bubble({ text, mine }: { text: string; mine: boolean }) {
  const parts = text.split(/(\d{5,})/g);
  return (
    <View style={[styles.bubble, mine ? styles.mine : styles.theirs]}>
      <Text style={[styles.text, mine && { color: colors.white }]}>
        {parts.map((p, i) =>
          /^\d{5,}$/.test(p) && !mine ? (
            <Text key={i} style={{ color: colors.primary, fontWeight: '600' }} onPress={() => Linking.openURL(`tel:${p}`)}>{p}</Text>
          ) : (
            p
          ),
        )}
      </Text>
    </View>
  );
}

export default function Chat() {
  const { params } = useRoute<RouteProp<RootStackParamList, 'Chat'>>();
  const { messages, sendChat } = useStore();
  const msg = messages.find((m) => m.id === params.id);
  const [text, setText] = useState('');
  const scroll = useRef<ScrollView>(null);

  useEffect(() => { scroll.current?.scrollToEnd({ animated: true }); }, [msg?.thread.length]);
  if (!msg) return null;

  const send = () => {
    const t = text.trim();
    if (!t) return;
    sendChat(msg.id, t);
    setText('');
  };

  let lastDate = '';
  return (
    <Screen
      title={msg.title}
      scroll={false}
      contentStyle={{ padding: 0, paddingBottom: 0 }}
      footer={
        <View style={styles.inputRow}>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Type something..."
            placeholderTextColor={colors.muted}
            style={styles.input}
            onSubmitEditing={send}
            returnKeyType="send"
          />
          <Pressable onPress={send} style={[styles.send, !text.trim() && { backgroundColor: colors.disabled }]}>
            <Ionicons name="arrow-forward" size={20} color={colors.white} />
          </Pressable>
        </View>
      }
    >
      <ScrollView ref={scroll} contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
        {msg.thread.map((m) => {
          const showDate = m.date !== lastDate;
          lastDate = m.date;
          return (
            <View key={m.id}>
              {showDate && <Text style={styles.date}>{m.date}</Text>}
              <View style={{ alignItems: m.from === 'me' ? 'flex-end' : 'flex-start' }}>
                <Bubble text={m.text} mine={m.from === 'me'} />
              </View>
            </View>
          );
        })}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  date: { textAlign: 'center', fontSize: 11, color: colors.muted, marginVertical: 12 },
  bubble: { maxWidth: '80%', padding: 14, borderRadius: radius.md, marginBottom: 10 },
  theirs: { backgroundColor: '#F0EFF9' },
  mine: { backgroundColor: colors.primary },
  text: { fontSize: 14, color: colors.text, lineHeight: 20 },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 16, paddingBottom: 24 },
  input: { flex: 1, height: 40, borderWidth: 1, borderColor: colors.border, borderRadius: 10, paddingHorizontal: 12, color: colors.text },
  send: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
});
