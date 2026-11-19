import React from 'react';
import { View, Text, Pressable, Switch, StyleSheet, Linking, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Avatar from '../common/Avatar';
import FocusStatusBar from '../common/FocusStatusBar';
import { useNav } from '../../navigation/useNav';
import { useStore } from '../../state/Store';
import { colors, radius } from '../../theme';

export default function Setting() {
  const navigation = useNav();
  const insets = useSafeAreaInsets();
  const { user, touchId, setTouchId, setLoggedIn } = useStore();

  const Row = ({ label, onPress }: { label: string; onPress: () => void }) => (
    <Pressable style={styles.row} onPress={onPress}>
      <Text style={styles.rowText}>{label}</Text>
      <Ionicons name="chevron-forward" size={20} color={colors.border} />
    </Pressable>
  );

  const signOut = () =>
    Alert.alert('Sign out', 'Do you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign out',
        style: 'destructive',
        onPress: () => { setLoggedIn(false); navigation.reset({ index: 0, routes: [{ name: 'SignIn' }] }); },
      },
    ]);

  return (
    <View style={styles.root}>
      <FocusStatusBar light />
      <View style={{ paddingTop: insets.top + 12, paddingHorizontal: 20 }}>
        <Text style={styles.header}>Setting</Text>
      </View>
      <View style={styles.avatar}><Avatar name={user.name} size={90} photo="me" /></View>

      <ScrollView style={styles.sheet} contentContainerStyle={{ paddingTop: 56, paddingHorizontal: 24, paddingBottom: 30 }}>
        <Text style={styles.name}>{user.name}</Text>
        <Row label="Password" onPress={() => navigation.navigate('ChangePassword')} />
        <View style={styles.row}>
          <Text style={styles.rowText}>Touch ID</Text>
          <Switch
            value={touchId}
            onValueChange={setTouchId}
            trackColor={{ true: colors.primary, false: colors.border }}
            thumbColor={colors.white}
          />
        </View>
        <Row label="Languages" onPress={() => navigation.navigate('Language')} />
        <Row label="App information" onPress={() => navigation.navigate('AppInformation')} />
        <Pressable style={[styles.row, { borderBottomWidth: 0 }]} onPress={() => Linking.openURL('tel:19008989')}>
          <Text style={styles.rowText}>Customer care</Text>
          <Text style={styles.care}>19008989</Text>
        </Pressable>
        <Pressable onPress={signOut} style={styles.signOut}>
          <Text style={{ color: colors.pink, fontWeight: '600' }}>Sign out</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.primary },
  header: { color: colors.white, fontSize: 20, fontWeight: '600' },
  avatar: { alignItems: 'center', marginTop: 12, zIndex: 2, marginBottom: -45 },
  sheet: { flex: 1, backgroundColor: colors.white, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl },
  name: { textAlign: 'center', color: colors.primary, fontSize: 16, fontWeight: '700', marginBottom: 20 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 56, borderBottomWidth: 1, borderBottomColor: '#EEEDF5' },
  rowText: { fontSize: 16, color: colors.text },
  care: { fontSize: 12, color: colors.muted },
  signOut: { alignSelf: 'center', marginTop: 28, padding: 10 },
});
