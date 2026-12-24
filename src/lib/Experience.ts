import { Cognex } from './Constants';

type Job = {
	company: string;
	url: string;
	logo: string;
	role: string;
	dates: string;
	promotedFrom?: { role: string; dates: string };
	blurb: string[];
};

const experience: Job[] = [
	{
		company: 'Cognex',
		url: Cognex,
		logo: '/logos/cognex.png',
		role: 'Product Manager',
		dates: 'January 2026 to now',
		promotedFrom: { role: 'Associate Product Manager', dates: 'June 2024 to January 2026' },
		blurb: [
			'I work on In-Sight 2D, the largest product line at Cognex by volume and revenue. These are smart cameras that use AI to inspect parts as they move down a factory line. I spend much of my time with the manufacturers and machine builders who use them, working out which problems matter most, then defining the right solution with engineering, sales and operations.',
			'I am a big proponent of using AI to accelerate workflows, and I\'ve built tools that are now used by every product team across the company. I joined as an Associate Product Manager and became a Product Manager in January 2026.'
		]
	},
	{
		company: 'MathWorks',
		url: 'https://www.mathworks.com',
		logo: '/logos/mathworks.png',
		role: 'Software Engineer Intern',
		dates: 'Summer 2023',
		blurb: [
			'I built an internal debugging tool for Simulink Code Inspector, working with engineers, UX designers and product managers. It took logs that ran past a thousand lines and turned them into linked pages that engineers could read and trace.'
		]
	},
	{
		company: 'Fidelity Investments',
		url: 'https://www.fidelity.com',
		logo: '/logos/fidelity.png',
		role: 'Software Engineer Intern',
		dates: 'Spring 2023',
		blurb: [
			'I worked on the account management platform behind Fidelity Crypto. My work was mostly on the backend side, building and migrating APIs for a user base of over 10 million people.'
		]
	},
	{
		company: 'Entrust',
		url: 'https://www.entrust.com',
		logo: '/logos/entrust.png',
		role: 'Software Developer Intern',
		dates: 'Spring 2022',
		blurb: [
			'I worked on the Partner Portal, where other businesses buy security certificates. I implemented a variety of full-stack features to improve the efficiency of our platform while making the user experience more pleasant.'
		]
	}
];

export default experience;
