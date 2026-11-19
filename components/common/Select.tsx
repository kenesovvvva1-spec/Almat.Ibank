import React, { useState } from 'react';
import { Pressable, Text, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import PickerModal, { Option } from './PickerModal';
import { colors, radius } from '../../theme';

type Props = {
  placeholder: string;
  title?: string;
  value?: string;
  options: Option[];
  onChange: (v: string) => void;
  searchable?: boolean;
  style?: StyleProp<ViewStyle>;
};

export default function Select({ placeholder, title, value, options, onChange, searchable, style }: Props) {
  const [open, setOpen] = useState(false);
  const label = options.find((o) => o.value === value)?.label;
  return (
    <>
      <Pressable style={[styles.wrap, style]} onPress={() => setOpen(true)}>
        <Text style={[styles.text, !label && { color: colors.muted }]} numberOfLines={1}>{label ?? placeholder}</Text>
        <Ionicons name="chevron-down" size={18} color={label ? colors.text : colors.muted} />
      </Pressable>
      <PickerModal
        visible={open}
        title={title ?? placeholder}
        options={options}
        selected={value}
        searchable={searchable}
        onSelect={(v) => { onChange(v); setOpen(false); }}
        onClose={() => setOpen(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  wrap: {
    height: 44, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, paddingHorizontal: 14,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, backgroundColor: colors.white,
  },
  text: { flex: 1, fontSize: 14, color: colors.text },
});
