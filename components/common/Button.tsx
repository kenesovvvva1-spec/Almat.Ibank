import React from 'react';
import { Pressable, Text, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { colors, radius } from '../../theme';

type Props = {
  title: string;
  onPress?: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  small?: boolean;
};

export default function Button({ title, onPress, disabled, style, small }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.btn,
        small && { height: 40, paddingHorizontal: 18 },
        disabled ? styles.disabled : styles.active,
        pressed && !disabled && { opacity: 0.85 },
        style,
      ]}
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
