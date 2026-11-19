import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors, radius, shadow } from '../../theme';

type Props = { options: string[]; value?: string; onChange: (v: string) => void; columns?: number };

/** Сетка кнопок-сумм ($10 / $50 / ...) */
export default function Chips({ options, value, onChange, columns = 3 }: Props) {
  const w = `${(100 - (columns - 1) * 3) / columns}%` as `${number}%`;
  return (
    <View style={styles.grid}>
      {options.map((o) => {
        const on = o === value;
        return (
          <Pressable key={o} onPress={() => onChange(o)} style={[styles.chip, { width: w }, on && styles.on]}>
            <Text style={[styles.text, on && { color: colors.white }]}>{o}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 20 },
  chip: { height: 44, borderRadius: radius.md, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center', marginBottom: 12, ...shadow },
  on: { backgroundColor: colors.primary },
  text: { fontSize: 15, color: colors.muted },
});
