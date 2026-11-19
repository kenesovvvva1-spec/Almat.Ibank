import React, { useEffect, useState } from 'react'
import { View, Text, StyleSheet } from 'react-native'
import Screen from '../common/Screen'
import { colors } from '../../theme'

const rates = [
	{ country: 'Vietnam', flag: '🇻🇳', buy: '1.403', sell: '1.746' },
	{ country: 'Nicaragua', flag: '🇳🇮', buy: '9.123', sell: '12.09' },
	{ country: 'Korea', flag: '🇰🇷', buy: '3.704', sell: '5.151' },
	{ country: 'Russia', flag: '🇷🇺', buy: '116.0', sell: '144.4' },
	{ country: 'China', flag: '🇨🇳', buy: '1.725', sell: '2.234' },
	{ country: 'Portugal', flag: '🇵🇹', buy: '1.403', sell: '1.746' },
	{ country: 'France', flag: '🇫🇷', buy: '23.45', sell: '34.56' },
	{ country: 'Nicaragua', flag: '🇳🇮', buy: '263.1', sell: '300.3' },
	{ country: 'China', flag: '🇨🇳', buy: '1.725', sell: '2.234' },
]

const CODES: Record<string, string> = {
	Vietnam: 'VND',
	Nicaragua: 'NIO',
	Korea: 'KRW',
	Russia: 'RUB',
	China: 'CNY',
	Portugal: 'EUR',
	France: 'EUR',
}
const fmtRate = (n: number) => (n >= 100 ? n.toFixed(1) : n.toFixed(3))

export default function ExchangeRate() {
	const [live, setLive] = useState<Record<string, number> | null>(null)
	useEffect(() => {
		fetch('https://open.er-api.com/v6/latest/USD')
			.then(r => r.json())
			.then(d => d?.rates && setLive(d.rates))
			.catch(() => undefined)
	}, [])

	return (
		<Screen title='Exchange rate' contentStyle={{ paddingHorizontal: 20 }}>
			<View style={[styles.row, { borderBottomWidth: 0 }]}>
				<Text style={[styles.head, { flex: 1 }]}>Country</Text>
				<Text style={[styles.head, styles.num]}>Buy</Text>
				<Text style={[styles.head, styles.num]}>Sell</Text>
			</View>
			{rates
				.map(r => {
					const rate = live?.[CODES[r.country]]
					return rate
						? { ...r, buy: fmtRate(rate), sell: fmtRate(rate * 1.01) }
						: r
				})
				.map((item, i) => (
					<View key={i} style={styles.row}>
						<Text style={styles.flag}>{item.flag}</Text>
						<Text style={[styles.cell, { flex: 1 }]}>{item.country}</Text>
						<Text style={[styles.cell, styles.num]}>{item.buy}</Text>
						<Text style={[styles.cell, styles.num]}>{item.sell}</Text>
					</View>
				))}
		</Screen>
	)
}

const styles = StyleSheet.create({
	row: {
		flexDirection: 'row',
		alignItems: 'center',
		paddingVertical: 14,
		borderBottomWidth: 1,
		borderBottomColor: '#EEEDF5',
	},
	head: { fontSize: 15, color: colors.muted },
	flag: { fontSize: 26, marginRight: 14 },
	cell: { fontSize: 16, color: colors.text },
	num: { width: 70, textAlign: 'left' },
})
