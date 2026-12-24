// English text of the whole site. The Turkish file (tr.ts) must have exactly the same shape.
export const en = {
	meta: {
		title: 'iGaming Platform Provider | Own Your Source Code',
		description: 'Stellar Team provides a modular iGaming system with full source code ownership. Run it independently or with expert support.'
	},
	models: {
		metaTitle: 'Operational Models – Stellar Team',
		metaDescription: 'Self-managed operation or guided ownership: see which way of running the Stellar Team iGaming system fits your team.',
		title: 'Operational Models',
		leads: [
			'Every operator works differently.',
			'Some want full *internal control*.\nOthers prefer to move faster with *external guidance*.',
			'Stellar Team’s system supports *both*.'
		],
		chooseTitle: 'When to Choose Each Model',
		chooseText: 'The choice depends on your internal structure and operational priorities.',
		self: {
			title: '*Self-Managed* Operation',
			name: 'Self-Managed Operation',
			text: [
				'Run the system entirely with your in-house team.',
				'You take full ownership of development, infrastructure, and day-to-day operations. Every component is accessible, configurable, and controlled ~internally~.',
				'This model gives you maximum independence and flexibility, but also requires a capable technical team and operational structure.'
			]
		},
		guided: {
			title: '*Guided* Ownership',
			name: 'Guided Ownership',
			text: [
				'Operate your system independently, with structured support when needed.',
				'You retain control over the platform while working with Stellar Team as a technical partner. Support can range from advisory to hands-on involvement, depending on your needs.',
				'This model allows you to move faster without giving up ownership.'
			]
		},
		chooseIf: (name: string) => `Choose ${name} if:`,
		rows: [
			{ text: 'You have an experienced in-house tech team', self: true },
			{ text: 'You want full control over every part of the system', self: true },
			{ text: 'You are prepared to manage infrastructure and scaling internally', self: true },
			{ text: 'You want to reduce complexity while keeping control', self: false },
			{ text: 'You need strategic or technical guidance', self: false },
			{ text: 'You prefer a flexible support model that adapts over time', self: false }
		],
		hybridTitle: 'Adopt a Hybrid Approach',
		hybridText: 'Start with guided support and gradually transition to full internal control as your team grows.',
		nextTitle: 'Where to go from here?',
		nextText: 'Understand how the system is structured or explore specific components in detail.',
		nextCta: 'Talk to Us'
	},
	resources: {
		metaTitle: 'Resources – Stellar Team',
		metaDescription: 'Articles on how iGaming platforms work, what operators own, and how to choose an operating model.',
		title: 'Resources',
		lead: 'A platform is not defined by its features, but by how well it can be understood, controlled, and adapted.',
		readMore: 'Read More',
		loadMore: 'Load More',
		filter: 'Filter articles by month'
	},
	privacy: {
		metaTitle: 'Privacy Policy – Stellar Team',
		metaDescription: 'The privacy policy of the Stellar Team website.'
	},
	contact: {
		metaTitle: 'Contact – Stellar Team',
		metaDescription: 'Talk to Stellar Team: schedule a free consultation about owning and running your iGaming platform.',
		kicker: 'Contact',
		title: 'Let’s talk - schedule a free consultation',
		sub: 'Take full ownership of your iGaming platform today.',
		social: 'Social profiles',
		firstName: 'First name',
		lastName: 'Last name',
		email: 'Email',
		phone: 'Phone',
		company: 'Company',
		message: 'Message',
		required: '* required',
		submit: 'Submit',
		sent: 'Message sent. We will get back to you shortly.',
		searchCountry: 'Search country',
		countryCode: 'Country code'
	},
	nav: {
		main: 'Main',
		skip: 'Skip to content',
		home: 'Stellar Team, back to top',
		services: 'Services',
		models: 'Models',
		resources: 'Resources',
		about: 'About',
		contact: 'Contact',
		dark: 'Dark',
		light: 'Light',
		themeLabel: 'Switch between light and dark theme',
		langLabel: 'Language'
	},
	hero: {
		starLabel: 'Stellar star assembling from five pieces on the horizon',
		title: 'iGaming Platform Provider', // the main heading of the home page, important for Google
		headline: ['Understand Your', 'Platform. Then', 'Decide How to Run It.'],
		sub: 'Full source code ownership. Modular architecture. Operate independently or with expert support.',
		primary: 'Explore our services',
		secondary: 'Book a consultation',
		slogan: 'Launch your brand into orbit.',
		areasTitle: 'Platform areas',
		areas: ['Platform Core', 'Wallet & Payments', 'Engagement', 'Betting & Gaming', 'Compliance', 'Interfaces']
	},
	about: {
		kicker: 'About us',
		title: 'What Stellar Team is',
		sub: 'Stellar Team provides a modular iGaming system built for operators who want full control.',
		points: ['Infrastructure', 'Ownership', 'Practical Knowledge'],
		card: 'You do not just get software. You get the system, the structure, and the understanding required to run it.',
		cta: 'Explore the system'
	},
	services: {
		kicker: 'Service Groups',
		title: 'Explore the system by functional area.',
		sub: 'Each area represents a group of services that define how your platform operates.',
		includes: 'Includes',
		cta: 'Explore model',
		region: 'Service groups',
		choose: 'Choose a service group',
		slide: (i: number, n: number, name: string) => `${i} of ${n}: ${name}`,
		groups: [
			{ name: 'Platform Core', text: 'Authentication, configuration, localisation, and system logic.', inc: ['Authentication', 'Configuration', 'Localisation', 'System logic'] },
			{ name: 'Wallet, Payments, and Transactions', text: 'Balance logic, cashier operations, and payment processing.', inc: ['Accounting', 'Cashier', 'Payment Integrations', 'Payment GC'] },
			{ name: 'Engagement, Retention, and Communication', text: 'Player communication, CRM, and retention tools.', inc: ['Messaging', 'Notifications', 'Bonus', 'CRM', 'Telegram', 'Intercom'] },
			{ name: 'Betting and Gaming Operations', text: 'Sportsbook and casino logic.', inc: ['Tickets', 'Sports Bets', 'Casino Control', 'Winners'] },
			{ name: 'Compliance, Reporting, and Oversight', text: 'Verification, reporting, and operational monitoring.', inc: ['Reporting', 'Report Calculator', 'KYC (Sumsub)'] },
			{ name: 'Interfaces and Experience Layer', text: 'The visible and operational interfaces.', inc: ['Website', 'Admin Panel'] }
		]
	},
	extra: {
		kicker: 'Additional Services',
		title: 'Add what you need, when you need it.',
		region: 'Additional services',
		prev: 'Previous service',
		next: 'Next service',
		choose: 'Choose a service',
		slide: (i: number, n: number, name: string) => `${i} of ${n}: ${name}`,
		slides: [
			{
				name: 'Casino Engine',
				cta: 'Explore Casino Engine',
				title: 'Power your casino with a fully controlled engine.',
				text: 'Run casino content on an engine you own and configure: game control, winners, and limits handled inside your platform rather than behind a provider’s wall.'
			},
			{
				name: 'CRM and Bonuses',
				cta: 'Explore CRM and Bonuses',
				title: 'Drive engagement with intelligent player management.',
				text: 'Messaging, notifications, bonuses and CRM in one place, so your team can shape the player journey without waiting on anyone else.'
			},
			{
				name: 'Third Party Tools',
				cta: 'Explore Third Party Tools',
				title: 'Integrate freely with the tools you trust.',
				text: 'Payments, KYC, communication and analytics tools connect through open integrations. Your stack, your choices, no lock-in.'
			}
		]
	},
	// HyperJump.svelte
	jump: {
		next: 'Next stop',
		hold: ['Hold', 'to jump'],
		home: 'Home' // the other texts come from hero and extra.slides
	},
	operate: {
		kicker: 'How You Operate',
		title: 'Multiple ways to run the system.',
		cta: 'Explore Models',
		models: [
			{ title: 'Self-Managed Operation', line: 'Run the system with your in-house team.', points: ['Full source code ownership', 'Full control over development', 'No dependency on providers'] },
			{ title: 'Guided Ownership', line: 'Work with Stellar Team as an external CTO.', points: ['Ongoing updates and improvements', 'Technical and strategic guidance', 'Support when needed'] }
		]
	},
	why: {
		kicker: 'Why This Structure Matters',
		title: 'A platform is not defined by its features, but by how well it can be understood, controlled, and adapted.',
		cards: [
			{ title: 'Full Control', text: 'You define how the system works.' },
			{ title: 'No Dependency', text: 'You are not locked into a provider.' },
			{ title: 'Modular Growth', text: 'Components evolve independently.' },
			{ title: 'Performance', text: 'Handles real-time load and traffic spikes.' }
		]
	},
	stack: { title: 'Our Tech Stack' },
	reach: {
		kicker: 'Reach Out',
		title: 'Start by understanding. Then decide how to build.',
		sub: 'Explore the system in detail or start a conversation.',
		cta: 'Get in touch'
	},
	footer: {
		tagline: 'A modular iGaming system built for operators who want full control.',
		social: 'Social profiles',
		menu: 'Footer menu',
		company: 'Company',
		about: 'About',
		services: 'Services',
		operate: 'How You Operate',
		faq: 'FAQ',
		resources: 'Resources',
		contact: 'Contact',
		phone: '[ phone number ]',
		address: '[ registered address ]',
		legal: 'Legal',
		privacy: 'Privacy Policy',
		terms: 'Terms of Service',
		cookies: 'Cookie Policy',
		accessibility: 'Accessibility Statement',
		copyright: '© 2026 by Stellar Team ·',
		entity: '[ Legal entity, reg. no. ]',
		top: 'Back to top'
	}
};

export type Dict = typeof en;
