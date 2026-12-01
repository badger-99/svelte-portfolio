import Assets from './assets';
import { getSkills } from './skills';
import type { Project } from './types';
import github from 'svelte-awesome/icons/github';
import globe from 'svelte-awesome/icons/globe';

/*
	Project pages (/projects/[slug]): a project gets a page, and its card opens it, only when it has
	a `description`. The description is the page body in markdown, like the experience entries:
	write it flush-left (4 spaces of indent = a code block) and escape backticks as \`.
	Images: copy them into static/ and link them by path (private-repo image URLs 404 for visitors).
	Header links come from `links`, so the live site already shows at the top of the page.
*/
const items: Array<Project> = [
	{
		slug: 'bellwether',
		color: '#D2AE66',
		description: `
Bellwether is a finance AI chat: ask about a stock and it answers with a live candlestick chart, the day's biggest movers and news briefings, drawn as interactive cards inside the conversation with information the AI model has access to.

## Where it came from

It began as the chat app I built at [Lightray Technologies](/experience/lightray-tech) when I was the only developer there. It was the front end for the company's own finance language model, so it was designed to work with any model behind it. In October 2026 the company handed the code over to me, and in late November I revived it as a public demo, currently running on DeepSeek.

## What it does

- **Charts.** Ask for a stock over any time range and get a candlestick chart with volume, in the exchange's own time zone.
- **Market movers.** The day's biggest gainers and losers among the 100 most-traded US stocks, as a grid of tiles. Tap one to see its chart.
- **News.** Recent articles, each with a short summary and a link to the source. Ask without naming a stock and it pulls news on the day's movers, so it can explain why they moved.
- **It reads the cards with you.** The AI sees the same data as the cards, so it points out what stands out instead of reading the numbers back to you.
- **Accounts and sharing.** Saved chat history, and share links that either follow the chat live or keep a snapshot.
- **Works on phones,** in light and dark themes.

## How it works

Each finance feature is a tool the AI can choose to use. When you ask a question:

1. The AI decides whether it needs market data, and which tool fits: chart, movers or news.
2. The tool fetches the data on the server, from Twelve Data for charts and Alpaca for movers and news.
3. The result streams into the reply as a card, with a placeholder while it loads and an error card if something goes wrong.
4. The AI gets a trimmed copy of the same data and writes its read of it.

A few details:

- **Cards are saved with the message,** so saved and shared chats show their charts again without fetching anything.
- **The AI knows when the data is from.** The movers result names its trading session, so on a weekend the AI won't call Friday's close "today".
- **No repeated news.** The news tool sees what earlier messages already showed and skips those articles.
- **API keys never reach the browser.** Every market data call runs on the server.

## Decisions

- **Turn an internal product into a public demo.** I cut the features that only made sense inside the company (API-key management, paid credits, phone verification) and kept the chat and its finance tools, behind a free account you can open with email or Google.
- **Upgrade in stages, so nothing was rewritten twice.** The code hadn't been touched since early 2025. The framework upgrades came first (Next.js 14 → 16, React 19, AI SDK 4 → 7, Tailwind 4), then the database and sign-in (Supabase → Neon with Drizzle and Better Auth), and the finance tools last, on the finished foundation.
- **Use data a public demo is allowed to show.** I compared market-data providers on their free-tier limits and terms of use. Alpaca supplies the movers and news, and Twelve Data the price candles, which keeps the demo within each provider's terms.
- **Work with an AI coding tool without handing it the thinking.** I used the revival to learn to work with Claude Code. I made the decisions and wrote the core myself: the tools the AI calls, wiring them into the chat, and turning their results into cards. Claude Code did the upgrades, the database migration, the data fetchers and the visual refresh, and I reviewed its work.
		`,
		shortDescription:
			'A finance AI chat that answers with live stock charts, market movers and news briefings.',
		links: [{ to: 'https://bellwether.alfredm.me/', label: 'Website', newTab: true, icon: globe }],
		logo: Assets.Bellwether,
		name: 'Bellwether',
		skills: getSkills(
			'nextjs',
			'ts',
			'ai-sdk',
			'neon',
			'drizzle',
			'postgresql',
			'tailwindcss',
			'vercel'
		),
		type: 'Web Application'
	},
	{
		slug: 'stresstest',
		color: '#3b82f6',
		/* Hidden until the page copy is written. To show: delete this line and the closing one.
		description:
			'StressTest is a stress check-in built on the Perceived Stress Scale (PSS-10), one of the most widely used stress questionnaires. A language model writes a short personal summary from your answers. Results stay in your browser, and the AI receives your answers but never your name.',
		*/
		shortDescription: 'A PSS-10 stress check-in with an AI-written summary. No account needed.',
		links: [
			{
				to: 'https://github.com/badger-99/stress_test',
				label: 'Source Code',
				newTab: true,
				icon: github
			},
			{ to: 'https://stresstest.alfredm.me/', label: 'Website', newTab: true, icon: globe }
		],
		logo: Assets.StressTest,
		name: 'StressTest',
		skills: getSkills('ts', 'nextjs', 'tailwindcss', 'vercel', 'zod', 'ai-sdk'),
		type: 'Web Application',
		screenshots: [
			{
				label: 'Home',
				src: 'src/lib/assets/screenshots/stresstest/Screenshot-1.png'
			},
			{
				label: 'Check-in',
				src: 'src/lib/assets/screenshots/stresstest/Screenshot-2.png'
			},
			{
				label: 'Results',
				src: 'src/lib/assets/screenshots/stresstest/Screenshot-3.png'
			},
			{
				label: 'History',
				src: 'src/lib/assets/screenshots/stresstest/Screenshot-4.png'
			}
		]
	},
	{
		slug: 'project-nehemiah',
		color: '#ffd00d',
		// Live system with members' personal data: describe what it does, never how to get at it
		// (no admin routes, auth or role details).
		/* Hidden until the page copy is written. To show: delete this line and the closing one.
		description: `
A contribution tracker for Capstone Fellowship, in daily use by the church in English and Kiswahili, with SMS reminders and email receipts. I designed and specified the system and shipped it with AI-assisted development, including unit and end-to-end test suites.

## What it does

_TODO: the features, in plain words (README "What it does")._

## How it works

_TODO: the architecture in a few points (README "How it works")._

## Decisions

_TODO: the choices worth asking about, and why._
		`,
		*/
		shortDescription:
			'A bilingual (English/Kiswahili) contribution tracker in daily use by a church.',
		links: [
			{
				to: 'https://projectnehemiah.capstonechurches.org',
				label: 'Website',
				newTab: true,
				icon: globe
			}
		],
		logo: Assets.ProjectNehemiah,
		name: 'Project Nehemiah',
		skills: getSkills(
			'nextjs',
			'ts',
			'supabase',
			'tailwindcss',
			'vitest',
			'playwright',
			'resend',
			'nextsms'
		),
		type: 'Volunteer Project'
	},
	{
		slug: 'camp-gilgal',
		color: '#dc2626',
		/* Hidden until the page copy is written. To show: delete this line and the closing one.
		description: `
The senior pastor's Camp Gilgal, a mentorship program for young ministers. A bilingual (Kiswahili/English) site where people register for its meetings and get SMS reminders, live since October 2026. I wrote the data layer and registration flow; the interface and tests were built with Claude Code, with every change reviewed before it shipped.

## What it does

_TODO: the features, in plain words (README "What it does")._

## How it works

_TODO: the architecture in a few points (README "How it works")._

## Decisions

_TODO: the choices worth asking about, and why._
		`,
		*/
		shortDescription:
			'Bilingual registration and SMS reminders for a mentorship program for young ministers.',
		links: [
			{
				to: 'https://campgilgal.org',
				label: 'Website',
				newTab: true,
				icon: globe
			}
		],
		logo: Assets.CampGilgal,
		name: 'Camp Gilgal',
		skills: getSkills(
			'svelte',
			'sveltekit',
			'ts',
			'postgresql',
			'cloudflare-workers',
			'neon',
			'drizzle',
			'nextsms'
		),
		type: 'Volunteer Project'
	},
	{
		slug: 'svelte-portfolio',
		color: '#ff7a00',
		shortDescription:
			'This portfolio website, in case you like it and want to make your own based on it! :)',
		links: [
			{
				to: 'https://github.com/badger-99/svelte-portfolio',
				label: 'Source Code',
				newTab: true,
				icon: github
			}
		],
		logo: Assets.Svelte,
		name: 'Svelte Portfolio',
		skills: getSkills('svelte', 'sveltekit', 'ts', 'tailwindcss', 'cloudflare-workers', 'resend'),
		type: 'Website'
	},
	{
		slug: 'workspace-reservation',
		color: '#c0c7d0',
		shortDescription:
			'Back-end half of a fullstack project that allows coworking space owners to manage their workspaces, and users to make bookings.',
		links: [
			{
				to: 'https://github.com/badger-99/workspace-reservation-back-end',
				label: 'Source Code',
				newTab: true,
				icon: github
			},
			{
				to: 'https://github.com/Zilola-Nazarova/workspace-reservation-front-end',
				label: 'Front-end repo',
				newTab: true,
				icon: github
			}
		],
		logo: Assets.Unknown,
		name: 'Workspace Reservation',
		skills: getSkills('ruby', 'rails', 'rspec', 'swagger'),
		type: 'Collaborative Project'
	}
];

const title = 'Projects';

const ProjectsData = { title, items };

export default ProjectsData;
