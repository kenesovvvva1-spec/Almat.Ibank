import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import Screen from '../common/Screen';
import Illustration from '../common/Illustration';
import Button from '../common/Button';
import { RootStackParamList } from '../../navigation/types';
import { useNav } from '../../navigation/useNav';
import { colors } from '../../theme';

/** Универсальный экран «успешно» */
export default function Result() {
  const navigation = useNav();
  const { params } = useRoute<RouteProp<RootStackParamList, 'Result'>>();
  const go = () =>
    navigation.reset({ index: 0, routes: [{ name: params.goTo ?? 'Main' }] });

  return (
    <Screen showBack={false} title="">
      <Illustration name={params.illustration ?? 'wallet'} />
      <Text style={styles.title}>{params.title}</Text>
      <Text style={styles.msg}>
        {params.segments.map((s, i) => (
          <Text
            key={i}
            style={s.c === 'pink' ? styles.pink : s.c === 'primary' ? styles.primary : undefined}
          >
            {s.t}
          </Text>
        ))}
      </Text>
      <Button title={params.buttonLabel ?? 'Confirm'} onPress={go} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { textAlign: 'center', fontSize: 16, fontWeight: '700', color: colors.primary, marginTop: 24, marginBottom: 20 },
  msg: { textAlign: 'center', fontSize: 14, color: colors.text, lineHeight: 22, marginBottom: 28, paddingHorizontal: 8 },
  pink: { color: colors.pink, fontWeight: '700' },
  primary: { color: colors.primary, fontWeight: '700' },
});
