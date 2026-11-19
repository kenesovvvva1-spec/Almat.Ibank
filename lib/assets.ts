export const illustrations = {
  wallet: { src: require('../assets/wallet.png'), ratio: 359 / 230 },
  success: { src: require('../assets/success.png'), ratio: 359 / 255 },
  piggy: { src: require('../assets/piggy.png'), ratio: 359 / 250 },
  exchange: { src: require('../assets/exchange.png'), ratio: 359 / 255 },
  shield: { src: require('../assets/shield.png'), ratio: 350 / 230 },
} as const;
export type IllustrationName = keyof typeof illustrations;

export const photos = {
  me: require('../assets/me.png'),
  emma: require('../assets/emma.png'),
  justin: require('../assets/justin.png'),
  push: require('../assets/push.png'),
  olivia: require('../assets/olivia.png'),
  alexander: require('../assets/alexander.png'),
  harper: require('../assets/harper.png'),
  thomas: require('../assets/thomas.png'),
  sanmatha: require('../assets/sanmatha.png'),
  biber: require('../assets/biber.png'),
} as const;
export type PhotoKey = keyof typeof photos;
