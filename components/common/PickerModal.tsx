import React, { useState } from 'react';
import { Modal, View, Text, Pressable, ScrollView, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from '../../theme';

export type Option = { value: string; label: string };

type Props = {
  visible: boolean;
  title: string;
  options: Option[];
  selected?: string;
  searchable?: boolean;
  onSelect: (v: string) => void;
  onClose: () => void;
};

export default function PickerModal({ visible, title, options, selected, searchable, onSelect, onClose }: Props) {
  const [q, setQ] = useState('');
  const list = q ? options.filter((o) => o.label.toLowerCase().includes(q.toLowerCase())) : options;
  const close = () => { setQ(''); onClose(); };
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={close}>
      <Pressable style={styles.backdrop} onPress={close}>
        <Pressable style={styles.card} onPress={() => undefined}>
          <Pressable style={styles.x} onPress={close} hitSlop={12}>
            <Ionicons name="close" size={20} color={colors.muted} />
          </Pressable>
          <Text style={styles.title}>{title}</Text>
          {searchable && (
            <View style={styles.search}>
              <Ionicons name="search" size={14} color={colors.muted} />
              <TextInput
                value={q}
                onChangeText={setQ}
                placeholder="Search"
                placeholderTextColor={colors.muted}
                style={{ flex: 1, marginLeft: 6, fontSize: 13, color: colors.text }}
              />
            </View>
          )}
          <ScrollView style={{ maxHeight: 340 }} keyboardShouldPersistTaps="handled">
            {list.map((o) => {
              const on = o.value === selected;
              return (
                <Pressable
                  key={o.value}
                  style={styles.row}
                  onPress={() => { setQ(''); onSelect(o.value); }}
                >
                  <Text style={[styles.rowText, on && styles.rowOn]}>{o.label}</Text>
                  {on && <Ionicons name="checkmark" size={18} color={colors.primary} style={styles.check} />}
                </Pressable>
              );
            })}
            {list.length === 0 && <Text style={[styles.rowText, { textAlign: 'center', padding: 16 }]}>Nothing found</Text>}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'center', padding: 16 },
  card: { backgroundColor: colors.white, borderRadius: radius.lg, paddingVertical: 20, paddingHorizontal: 16 },
  x: { position: 'absolute', right: 14, top: 14, zIndex: 2 },
  title: { textAlign: 'center', fontSize: 15, fontWeight: '600', color: colors.text, marginBottom: 10 },
  search: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: colors.border, borderRadius: 20, paddingHorizontal: 12, height: 36, marginBottom: 8 },
  row: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#EEEDF5', justifyContent: 'center' },
  rowText: { textAlign: 'center', fontSize: 15, color: colors.muted },
  rowOn: { color: colors.primary, fontWeight: '700' },
  check: { position: 'absolute', right: 6 },
});
