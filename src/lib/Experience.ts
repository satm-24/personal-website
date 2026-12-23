import { Cognex } from './Constants';

type Job = { company: string; url?: string; role: string; dates: string; blurb: string[] };

const experience: Job[] = [
	{
		company: 'Cognex',
		url: Cognex,
		role: 'Product Manager',
		dates: 'June 2024 to now',
		blurb: [
			'I work on In-Sight 2D, the largest product line at Cognex by volume and revenue. These are the smart cameras that inspect parts as they move down a factory line. I spend much of my time with the manufacturers and machine builders who use them, working out which problems matter most, then getting the hardware and software that solves them built and launched with engineering, suppliers and sales.',
			'I also build AI tools for our own teams. One sorts hundreds of customer requests a month into themes, and every product team now uses it to decide what to build next. I joined as an Associate Product Manager and became a Product Manager in January 2026.'
		]
	},
	{
		company: 'MathWorks',
		role: 'Software Engineer Intern',
		dates: 'Summer 2023',
		blurb: [
			'I built an internal debugging tool for Simulink Code Inspector, working with engineers, UX designers and product managers. It took logs that ran past a thousand lines and turned them into linked pages that engineers could read and trace.'
		]
	},
	{
		company: 'Fidelity Investments',
		role: 'Software Engineer Intern',
		dates: 'Spring 2023',
		blurb: [
			'I worked on the account management platform behind Fidelity Crypto. My part was keeping it fast and dependable: preparing its services for ten times the transaction volume, and cutting load times for users by about two thirds.'
		]
	},
	{
		company: 'Entrust',
		role: 'Software Developer Intern',
		dates: 'Spring 2022',
		blurb: [
			'I worked on the Partner Portal, where other businesses buy security certificates and digital signing. I modernized the interface and built a new signup flow that raised signups by 20%.'
		]
	},
	{
		company: 'Zebra Technologies',
		role: 'Data Visualization Intern',
		dates: 'Summer 2019',
		blurb: [
			'I made a series of tutorials for Qlik Sense, a data visualization tool, that clients used at the company’s annual conference.'
		]
	}
];

export default experience;
