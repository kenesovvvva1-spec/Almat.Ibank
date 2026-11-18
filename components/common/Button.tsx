import React from 'react';
import { Pressable, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors, radius } from '../../theme';

type Props = {
  title: string;
  onPress?: () => void;
  disabled?: boolean;
  style?: ViewStyle;
};

export default function Button({ title, onPress, disabled, style }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[styles.btn, disabled ? styles.disabled : styles.active, style]}
    >
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: { height: 44, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  active: { backgroundColor: colors.primary },
  disabled: { backgroundColor: colors.disabled },
  text: { color: colors.white, fontSize: 16, fontWeight: '500' },
});
