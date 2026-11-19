import React from 'react';
import { View, Text, ScrollView, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScreenHeader from './ScreenHeader';
import FocusStatusBar from './FocusStatusBar';
import { colors, radius } from '../../theme';

type Props = {
  headerTitle: string;
  showBack?: boolean;
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  children: React.ReactNode;
};

/** Общий каркас для Sign in / Sign up: фиолетовая шапка + белый лист + иллюстрация */
export default function AuthLayout({ headerTitle, showBack = true, title, subtitle, icon, children }: Props) {
  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <FocusStatusBar light />
      <ScreenHeader title={headerTitle} dark showBack={showBack} />
      <ScrollView
        style={styles.sheet}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>

        <View style={styles.illustration}>
          <View style={styles.circle}>
            <Ionicons name={icon} size={64} color={colors.primary} />
          </View>
          <View style={[styles.dot, { top: 0, left: 90, width: 10, height: 10, backgroundColor: colors.primary }]} />
          <View style={[styles.dot, { top: 20, right: 40, width: 24, height: 24, backgroundColor: colors.pink }]} />
          <View style={[styles.dot, { top: 70, left: 20, width: 10, height: 10, backgroundColor: colors.teal }]} />
          <View style={[styles.dot, { bottom: 30, left: 55, width: 20, height: 20, backgroundColor: colors.orange }]} />
          <View style={[styles.dot, { bottom: 40, right: 60, width: 10, height: 10, backgroundColor: colors.blue }]} />
        </View>

        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.primary },
  sheet: { flex: 1, backgroundColor: colors.white, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl },
  content: { padding: 24, paddingBottom: 40 },
  title: { fontSize: 24, fontWeight: '700', color: colors.primary },
  subtitle: { fontSize: 12, color: colors.text, marginTop: 4 },
  illustration: { height: 170, alignItems: 'center', justifyContent: 'center', marginVertical: 20 },
  circle: { width: 150, height: 150, borderRadius: 75, backgroundColor: '#E6E3FF', alignItems: 'center', justifyContent: 'center' },
  dot: { position: 'absolute', borderRadius: 20 },
});
