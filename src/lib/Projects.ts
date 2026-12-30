type Shot = { src: string; alt: string; width: number; height: number };
type Project = { title: string; made: string; description: string; url?: string; play?: string; open?: string; shots?: Shot[] };

export const recent: Project[] = [
	{
		title: 'Dress Rehearsal',
		made: 'AI styling app, 2026',
		description:
			'Dress a pixel art version of yourself in clothes you own, get advice on what goes together, then see the outfit on a photo of you. An agent researches style trends every day, but it only changes its advice when at least three independent sources agree on two separate days.',
		shots: [
			{
				src: '/projects/dress-rehearsal.webp',
				alt: 'A pixel art person in an olive bomber, blue oxford shirt, dark jeans and white sneakers, rated a perfect match, next to other tops to try',
				width: 1400,
				height: 994
			}
		]
	},
	{
		title: 'Card Picker',
		made: 'iPhone app, 2026',
		description:
			'Shows what each of your credit cards is good for and which credits to use before they run out. It tracks what you’ve used and missed, tells you what your points are worth, and finds the best card for a store. There’s no bank login, and everything you enter stays on your phone.',
		shots: [
			{
				src: '/projects/card-picker-wallet.webp',
				alt: 'The wallet screen, with $77 in credits left to use this month across three sample cards',
				width: 640,
				height: 1391
			},
			{
				src: '/projects/card-picker-search.webp',
				alt: 'The search screen, listing the best card for restaurants, groceries, gas, flights and more',
				width: 640,
				height: 1391
			}
		]
	},
	{
		title: 'The Country Club',
		made: 'Browser game, 2026',
		description:
			'A first-person ski and golf simulator set in real places. Pick your skis or snowboard and ride Okemo, Stowe or Vail, or play Pebble Beach and two Massachusetts courses. The terrain is built from real maps, elevation data and aerial imagery.',
		url: 'https://github.com/satm-24/The-Country-Club',
		play: 'https://satm-24.github.io/The-Country-Club/'
	},
	{
		title: 'GroupChatter',
		made: 'Browser app, 2026',
		description:
			'Turns your iMessage group chat into a field guide, where everyone becomes a bird based on how they text. It has awards, moods, word clouds and a map of who flocks together. It uses your computer’s chat.db file to read messages, and uses a small, secure AI model (trained by RoBERTa) to analyze sentiment right in the page. None of your messages are stored, and everything is deleted when the tab is closed.',
		url: 'https://github.com/satm-24/groupchatter',
		open: 'https://satm-24.github.io/groupchatter/'
	}
];

export const earlier: Project[] = [
	{
		title: 'Financial Education Discord Bot',
		made: 'Node.js, TypeScript, MongoDB',
		description:
			'A quiz bot that teaches basic financial concepts, with points and a leaderboard so friends can compete.',
		url: 'https://github.com/satm-24/Financial-Education-Discord-Bot'
	},
	{
		title: 'Cryptocurrency Price Tracker',
		made: 'React',
		description: 'Live prices and market data for cryptocurrencies, from the CoinGecko API.',
		url: 'https://github.com/satm-24/crypto-tracker',
		open: 'https://satm-crypto-tracker.netlify.app/'
	},
	{
		title: 'Image Processing Software',
		made: 'Java, Swing',
		description:
			'A desktop app for generating images and applying filters and color changes, such as blur, sharpen and sepia.',
		url: 'https://github.com/satm-24/Image-Manipulator'
	},
	{
		title: 'Maze Solver',
		made: 'Java',
		description: 'Generates random mazes, then shows how different search algorithms solve them.'
	}
];
