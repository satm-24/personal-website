type Project = { title: string; made: string; description: string; url?: string };

export const recent: Project[] = [
	{
		title: 'Wardrobe Buddy',
		made: 'AI styling app, 2026',
		description:
			'Try outfits on virtually and get advice on what to wear. An agent researches style trends every day, but it only changes its advice when at least three independent sources agree on two separate days.'
	},
	{
		title: 'GRE Coach',
		made: 'AI study planner, 2026',
		description:
			'Tell it what you studied, out loud or typed, and it writes a study log for you to confirm. Then it replans the weeks you have left around the days you missed.'
	},
	{
		title: 'Card Picker',
		made: 'iPhone app, 2026',
		description:
			'Tells you which credit card to use at the register. It suggests the store you’re in from your location, then ranks your cards by what they’d earn there, including rotating categories and live offers.'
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
		url: 'https://github.com/satm-24/crypto-tracker'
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
