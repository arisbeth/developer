import civicPulseImage from '$lib/assets/projects/ux/civic-pulse.jpg';
import folioTreasuryImage from '$lib/assets/projects/ux/folio-treasury.jpg';
import lumenHealthImage from '$lib/assets/projects/ux/lumen-health.jpg';
import maisonAtelierImage from '$lib/assets/projects/ux/maison-atelier.jpg';

export type CaseInsight = {
	title: string;
	body: string;
};

export type CaseMetric = {
	value: string;
	label: string;
};

export type UxCaseStudy = {
	slug: string;
	title: string;
	category: string;
	accent: string;
	image: string;
	year: string;
	role: string;
	client: string;
	timeline: string;
	tools: string[];
	overview: string;
	context: {
		challenge: string;
		user: string;
		business: string;
	};
	research: {
		methods: string[];
		insights: CaseInsight[];
	};
	proposal: {
		flows: string;
		ia: string;
		visual: string;
		implementation: string;
	};
	impact: {
		narrative: string;
		metrics: CaseMetric[];
	};
};

export const uxCaseStudies: UxCaseStudy[] = [
	{
		slug: 'civic-pulse',
		title: 'Civic Pulse',
		category: 'Civic tech · Services · UX/UI',
		accent: '#00b76b',
		image: civicPulseImage,
		year: '2024',
		role: 'UX Designer & UI system',
		client: 'Municipal digital services',
		timeline: '16 weeks',
		tools: ['Figma', 'Optimal Workshop', 'WCAG audits', 'Plain language review'],
		overview:
			'A mobile-first front door for city services that helps residents start the right request the first time — permits, waste, and benefits without knowing the department name.',
		context: {
			challenge:
				'The city website was organized by department org chart. Residents searched “broken streetlight” and landed on a PDF from 2019. Call center volume was unsustainable, and bilingual households were twice as likely to abandon a request.',
			user: 'Residents under time pressure, often on mobile data, including first-time applicants for benefits and people who do not know which office owns their problem.',
			business:
				'The city needed fewer misrouted tickets, higher digital completion, and a service layer that departments could update without a redesign every budget cycle.'
		},
		research: {
			methods: [
				'Service safari across 4 physical counters',
				'Call-center listen-ins (2 shifts)',
				'Open card sort with 18 residents (EN/ES)',
				'Tree test of the proposed IA',
				'Plain-language review with a community panel'
			],
			insights: [
				{
					title: 'People search by life event, not department',
					body: '“I need a dumpster after a flood” is not “Public Works → Waste → Temporary containers.” IA had to start from situations.'
				},
				{
					title: 'Progress is the product',
					body: 'Forms that died on missing documents created repeat visits. Residents needed a checklist of what to bring, with the ability to start now and finish later with a simple code — no account required.'
				},
				{
					title: 'Language toggle was not localization',
					body: 'Spanish pages were delayed translations of English bureaucracy. Trust improved when examples, dates, and error messages were rewritten with the community panel, not just translated.'
				}
			]
		},
		proposal: {
			flows:
				'Start with “What do you need help with?” then branch into a guided service. Each service has: Can I do this? What do I need? Do it / Book it / Track it. A guest continuation code replaced forced account creation for first requests.',
			ia: 'Situation-based taxonomy (Home, Streets, Payments, Benefits, Records) sitting above department ownership. Owners still appeared as “Handled by…” for transparency, but never as the way in.',
			visual:
				'High-contrast civic UI, 16px minimum body, large tap targets, and a consistent status language (Received, In review, Needs you, Done). Iconography was secondary to plain labels. The design system was documented so other departments could launch new services without inventing new patterns.',
			implementation:
				'Delivered a Figma library, content model for service pages, and acceptance criteria for bilingual completeness. Partnered with engineering on progressive enhancement: the request flow worked without a single-page-app dependency for older city devices.'
		},
		impact: {
			narrative:
				'The city measured success as correctly routed requests, completion without a phone call, and equity of completion between English and Spanish sessions.',
			metrics: [
				{ value: '−31%', label: 'Misrouted service tickets' },
				{ value: '+44%', label: 'Digital requests completed' },
				{ value: '−18%', label: 'Call volume on top 10 intents' },
				{ value: '0.9×', label: 'ES/EN completion gap closed' }
			]
		}
	},
	{
		slug: 'folio-treasury',
		title: 'Folio Treasury',
		category: 'Fintech · Dashboard · UX/UI',
		accent: '#6877ff',
		image: folioTreasuryImage,
		year: '2025',
		role: 'Product Designer',
		client: 'Independent contractor platform',
		timeline: '10 weeks',
		tools: ['Figma', 'Amplitude', 'Dovetail', 'Spreadsheet modeling'],
		overview:
			'A cash-flow workspace for freelancers who are paid irregularly — designed to answer “can I take this week off?” without opening five banking apps.',
		context: {
			challenge:
				'Users loved getting paid through the platform, then left it. Tax season and cash crunches happened in spreadsheets, which meant the product had almost no daily habit and a weak retention story.',
			user: 'Designers, consultants, and crew leads with lumpy income, multiple clients, and a fear of being surprised by quarterly taxes or late invoices.',
			business:
				'The company needed a reason to open the app between payouts, and a path to premium insights without turning the product into a full accounting suite.'
		},
		research: {
			methods: [
				'Diary study with 9 contractors over 3 weeks',
				'Jobs-to-be-done interviews (n=11)',
				'Funnel analysis of invoice → payout → return visit',
				'Card sort for money vocabulary (income, reserved, available)',
				'Prototype tests of three dashboard information architectures'
			],
			insights: [
				{
					title: 'Balance is a lie they already distrust',
					body: 'A single “available” number felt reckless. People mentally hold tax, rent, and “do not touch” money. The UI had to show reserved vs. spendable at a glance.'
				},
				{
					title: 'The real question is forward, not historical',
					body: 'Bank apps excel at last month. Contractors needed a 30-day runway: invoices likely to land, bills already committed, and a safe-to-spend floor.'
				},
				{
					title: 'Accounting language created drop-off',
					body: '“Liabilities” and “accrual” lost people. They used words like set aside, coming in, and already promised. The product had to speak that dialect.'
				}
			]
		},
		proposal: {
			flows:
				'Primary path: Land on Runway → scan next 30 days → move money into Set aside buckets → approve an invoice reminder. Secondary path for tax: a quarterly estimate that updates when a payout clears, never as a separate “tax product.”',
			ia: 'Four spaces only: Runway, Invoices, Set aside, Activity. Reports lived inside Activity instead of a fifth nav item. Empty states taught the model with one sample invoice instead of a blank chart.',
			visual:
				'A dense but breathable dashboard: monospace numerals for money, pink for outgoing commitments, teal for incoming. Charts were secondary to a timeline of cash events so the story could be read without interpretation.',
			implementation:
				'Designed for a SvelteKit shell already in progress: responsive data table patterns, skeleton loading for delayed bank data, and a component API for “money + qualifier” so engineers never rendered a bare currency without context.'
		},
		impact: {
			narrative:
				'We treated weekly return visits and “set aside created” as leading indicators, with tax-estimate confidence as the north-star for the premium tier.',
			metrics: [
				{ value: '2.4×', label: 'Weekly active return visits' },
				{ value: '61%', label: 'Users who created a Set aside bucket' },
				{ value: '−34%', label: 'Support tickets about “where is my money”' },
				{ value: '+19pt', label: 'Intent to pay for insights (survey)' }
			]
		}
	},
	{
		slug: 'maison-atelier',
		title: 'Maison Atelier',
		category: 'Luxury retail · E-commerce · UX/UI',
		accent: '#f5a7d7',
		image: maisonAtelierImage,
		year: '2024',
		role: 'UX/UI Designer',
		client: 'Heritage fashion house e-commerce',
		timeline: '12 weeks',
		tools: ['Figma', 'Lookback', 'Hotjar', 'Content inventory'],
		overview:
			'An editorial shopping experience that protects brand ritual while making size, availability, and appointment booking as clear as a boutique fitting room.',
		context: {
			challenge:
				'The site looked expensive and converted poorly. High bounce on product pages, low add-to-bag, and a concierge team answering the same three questions: fabric, fit, and whether the piece was actually in stock.',
			user: 'Returning clients who already know the house, and new luxury shoppers who need permission and proof before they commit to a four-figure garment online.',
			business:
				'Leadership wanted digital revenue without diluting in-store ceremony. The site had to sell, book studio appointments, and still feel like the lookbook — not a marketplace grid.'
		},
		research: {
			methods: [
				'Content audit of 140 SKUs and lookbook stories',
				'5 in-boutique intercept interviews',
				'Session replay review of product-page rage clicks',
				'Moderated tests with 7 shoppers (new vs. returning)',
				'Stakeholder workshops with buying, atelier, and concierge'
			],
			insights: [
				{
					title: 'Beauty was hiding the decision',
					body: 'Full-bleed photography left no stable place for size, composition, or delivery. Shoppers scrolled for proof and never found a “yes.”'
				},
				{
					title: 'Stock honesty is luxury',
					body: 'Showing waitlists only after add-to-bag felt like a bait. Clients expected a boutique-level truth: available, made to order, or book a viewing.'
				},
				{
					title: 'Editorial and commerce were fighting',
					body: 'Campaign stories and product PDPs were separate sites in spirit. People who arrived from Instagram had no path from mood to SKU.'
				}
			]
		},
		proposal: {
			flows:
				'A dual path: Browse as story (lookbook chapters with shoppable markers) and Browse as wardrobe (filtered, still cinematic). Product pages opened in a split layout: film on the left, decision panel sticky on the right — size, craft, availability, appointment.',
			ia: 'Replaced mega-menu clutter with Collections, Atelier, and Journal. Size & care became a persistent drawer, not a buried tab. Appointment booking used the same availability model as inventory so concierge and site never disagreed.',
			visual:
				'Restrained UI chrome, large type, and a single accent for actionable moments. Motion was slow and intentional: image crossfades, no playful bounce. The decision panel used a paper-like surface so photography could stay immersive without losing contrast.',
			implementation:
				'Specs covered art direction constraints (never crop a garment at the knee), image aspect ratios for lookbook vs. PDP, and a headless CMS mapping from editorial modules to product references. Accessibility: focus order through the sticky panel, reduced-motion stills for campaign film.'
		},
		impact: {
			narrative:
				'Impact mixed commercial KPIs with brand health: add-to-bag, appointment bookings, and a qualitative “this still feels like us” score from the house’s creative director and concierge team.',
			metrics: [
				{ value: '+27%', label: 'Add-to-bag from PDP' },
				{ value: '−41%', label: 'Concierge tickets on stock & fit' },
				{ value: '3.1×', label: 'Studio appointments from the site' },
				{ value: '8.4/10', label: 'Brand-fit score (internal panel)' }
			]
		}
	},
	{
		slug: 'lumen-health',
		title: 'Lumen Health',
		category: 'Healthcare · Patient portal · UX/UI',
		accent: '#00b7a7',
		image: lumenHealthImage,
		year: '2025',
		role: 'Lead UX/UI Designer',
		client: 'Regional telehealth network',
		timeline: '14 weeks',
		tools: ['Figma', 'FigJam', 'Maze', 'Notion', 'WCAG 2.2'],
		overview:
			'A calmer patient portal that turns intake, visit prep, and follow-up into one continuous journey instead of a stack of disconnected forms.',
		context: {
			challenge:
				'Patients abandoned pre-visit intake at 41%. Front-desk staff spent evenings chasing missing insurance, consent, and symptom details while clinicians entered appointments with incomplete charts.',
			user: 'Adults managing care for themselves or a family member, often on a phone, often anxious, and rarely willing to complete a 12-screen medical form twice.',
			business:
				'The network needed higher completed-intake rates, fewer no-shows, and a portal that could sit on top of an existing EHR without adding more staff hours.'
		},
		research: {
			methods: [
				'12 contextual interviews with patients and caregivers',
				'6 shadowing sessions at two clinic front desks',
				'Analytics review of 90 days of portal drop-off',
				'Competitive teardown of 5 telehealth portals',
				'Task-based usability tests with 8 participants (Maze + moderated)'
			],
			insights: [
				{
					title: 'Anxiety, not literacy, was the blocker',
					body: 'People understood the questions. They stalled when a screen asked for information they did not have in hand, with no way to save and return without losing progress.'
				},
				{
					title: 'One task, many identities',
					body: 'Caregivers booked for parents and children. The portal assumed a single patient profile, forcing duplicate accounts and mismatched insurance records.'
				},
				{
					title: 'Staff trusted paper more than the portal',
					body: 'Nurses printed incomplete submissions because the EHR view hid which fields were still pending. Trust would only return if status was visible on both sides.'
				}
			]
		},
		proposal: {
			flows:
				'Reframed intake as a three-act journey: Prepare (who is this visit for), Complete (progressive disclosure by appointment type), Confirm (what the clinic already has vs. what is still needed). Save-and-resume became a first-class action, not an error state.',
			ia: 'Collapsed seven top-level items into four: Visits, Records, Household, Support. Household became the system of record for dependents, reducing duplicate profiles. Status chips (Ready, Needs info, In review) appeared in both patient and staff views.',
			visual:
				'A quiet clinical palette: deep charcoal, teal focus states, and generous type sizes for medication names. High-contrast form controls, 44px targets, and a persistent “where you are” stepper reduced the feeling of being trapped in a form.',
			implementation:
				'Handoff included a tokenized UI kit, annotated flows for edge cases (minor patients, expired insurance), and a component spec for the EHR status panel. Accessibility was designed in: labels, error recovery, and keyboard order were part of the Figma file, not a later audit.'
		},
		impact: {
			narrative:
				'Success was measured in completed intakes before the appointment window, staff time spent on chase-down calls, and post-visit CSAT for “I knew what to do next.”',
			metrics: [
				{ value: '+38%', label: 'Completed pre-visit intake' },
				{ value: '−22%', label: 'Day-of paperwork time' },
				{ value: '4.6/5', label: 'Task success in usability tests' },
				{ value: '−17%', label: 'No-show rate on video visits' }
			]
		}
	}
];

export function getUxCaseStudy(slug: string) {
	return uxCaseStudies.find((study) => study.slug === slug);
}

export function getUxCaseStudySlugs() {
	return uxCaseStudies.map((study) => study.slug);
}
