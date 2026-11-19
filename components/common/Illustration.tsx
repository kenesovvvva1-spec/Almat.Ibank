import React from 'react';
import { Image, View } from 'react-native';
import { illustrations, IllustrationName } from '../../lib/assets';

export default function Illustration({ name, width = '100%' }: { name: IllustrationName; width?: number | `${number}%` }) {
  const it = illustrations[name];
  return (
    <View style={{ alignItems: 'center', marginVertical: 8 }}>
      <Image source={it.src} resizeMode="contain" style={{ width, aspectRatio: it.ratio }} />
    </View>
  );
}
