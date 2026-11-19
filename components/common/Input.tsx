import React, { useState } from 'react';
import { View, Text, TextInput, TextInputProps, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from '../../theme';

type Props = TextInputProps & { secure?: boolean; label?: string; error?: boolean };

export function Label({ children }: { children: React.ReactNode }) {
  return <Text style={styles.label}>{children}</Text>;
}

export default function Input({ secure, label, error, style, ...rest }: Props) {
  const [hidden, setHidden] = useState(!!secure);
  return (
    <>
      {!!label && <Label>{label}</Label>}
      <View style={[styles.wrap, error && { borderColor: colors.pink }]}>
        <TextInput
          placeholderTextColor={colors.muted}
          secureTextEntry={hidden}
          style={[styles.input, style]}
          {...rest}
        />
        {secure && (
          <Pressable onPress={() => setHidden((v) => !v)} hitSlop={10}>
            <Ionicons name={hidden ? 'eye-off-outline' : 'eye-outline'} size={20} color={colors.muted} />
          </Pressable>
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 11, fontWeight: '600', color: colors.muted, marginBottom: 8 },
  wrap: {
    height: 44,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: colors.white,
  },
  input: { flex: 1, fontSize: 14, color: colors.text, height: '100%' },
});
