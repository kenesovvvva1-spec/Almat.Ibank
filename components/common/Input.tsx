import React, { useState } from 'react';
import { View, TextInput, TextInputProps, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from '../../theme';

type Props = TextInputProps & { secure?: boolean };

export default function Input({ secure, style, ...rest }: Props) {
  const [hidden, setHidden] = useState(!!secure);
  return (
    <View style={styles.wrap}>
      <TextInput
        placeholderTextColor={colors.muted}
        secureTextEntry={hidden}
        style={[styles.input, style]}
        {...rest}
      />
      {secure && (
        <Pressable onPress={() => setHidden((v) => !v)} hitSlop={10}>
          <Ionicons name={hidden ? 'chevron-down' : 'chevron-up'} size={20} color={colors.muted} />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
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
  input: { flex: 1, fontSize: 14, color: colors.text },
});
