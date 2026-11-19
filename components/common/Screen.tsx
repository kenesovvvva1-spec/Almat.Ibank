import React from 'react';
import { View, ScrollView, KeyboardAvoidingView, Platform, StyleSheet, ViewStyle } from 'react-native';
import ScreenHeader from './ScreenHeader';
import FocusStatusBar from './FocusStatusBar';
import { colors, radius } from '../../theme';

type Props = {
  title?: string;
  /** фиолетовая шапка + белый «лист» */
  dark?: boolean;
  showBack?: boolean;
  right?: React.ReactNode;
  scroll?: boolean;
  bg?: string;
  contentStyle?: ViewStyle;
  footer?: React.ReactNode;
  children: React.ReactNode;
};

export default function Screen({
  title, dark, showBack = true, right, scroll = true, bg, contentStyle, footer, children,
}: Props) {
  const body = scroll ? (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={[styles.content, contentStyle]}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  ) : (
    <View style={[{ flex: 1 }, styles.content, contentStyle]}>{children}</View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: dark ? colors.primary : bg ?? colors.white }}>
      <FocusStatusBar light={!!dark} />
      <ScreenHeader title={title} dark={dark} showBack={showBack} right={right} />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {dark ? <View style={styles.sheet}>{body}</View> : body}
        {footer}
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 40 },
  sheet: { flex: 1, backgroundColor: colors.white, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, overflow: 'hidden' },
});
