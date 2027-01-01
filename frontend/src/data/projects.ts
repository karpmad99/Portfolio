export type Localized = { pl: string; en: string };

export interface Project {
	name: Localized;
	description: Localized;
	tech: string[];
	status: Localized;
	links: { label: string; href: string }[];
	/** Projekt poboczny: mniej istotny i daleki od ukończenia. */
	side?: boolean;
}

const same = (text: string): Localized => ({ pl: text, en: text });
const WIP: Localized = { pl: 'W trakcie prac', en: 'In progress' };
const PAUSED: Localized = { pl: 'Wstrzymany', en: 'On hold' };

export const PROJECTS: Project[] = [
	{
		name: same('Pigoowa'),
		description: {
			pl: 'Aplikacja do leków i wizyt lekarskich: harmonogram dawek, historia przyjęć, szacowanie zapasu. Web (PWA) i Android z lokalnymi przypomnieniami. Testy jednostkowe, end-to-end i dostępności. Konta w Supabase z RLS działają na środowisku lokalnym. Android w przygotowaniu do publikacji w Google Play.',
			en: 'Medication and doctor visit tracker: dose schedules, intake history, stock estimates. Web (PWA) and Android with local reminders. Unit, end-to-end and accessibility tests. Supabase accounts with RLS run on a local stack. Android release on Google Play in preparation.',
		},
		tech: ['React 19', 'TypeScript', 'Tailwind', 'TanStack Query', 'React Hook Form', 'Zod', 'Supabase', 'Capacitor', 'Vitest', 'Playwright'],
		status: { pl: 'Działająca aplikacja', en: 'Live app' },
		links: [
			{ label: 'pigoowa.com.pl', href: 'https://pigoowa.com.pl/' },
			{ label: 'GitHub', href: 'https://github.com/karpmad99/Pigoowa---Medication-Doctor-Visit-Tracker' },
		],
	},
	{
		name: same('Pizzeria Template Website'),
		description: {
			pl: 'Szablon strony dla gastronomii z panelem menu i godzin. Supabase Auth, uprawnienia w bazie (RLS) sprawdzane testami, zapis w jednej transakcji i aktualizacje na żywo (Realtime). CI w GitHub Actions, hosting na Vercel.',
			en: 'Restaurant website template with a menu and opening hours admin panel. Supabase Auth, tested database permissions (RLS), single-transaction saves and live updates (Realtime). CI with GitHub Actions, hosted on Vercel.',
		},
		tech: ['React', 'TypeScript', 'Vite', 'Tailwind', 'Supabase', 'Vitest'],
		status: { pl: 'Działające demo', en: 'Live demo' },
		links: [
			{ label: 'Demo', href: 'https://pizzeria-template-website.vercel.app/' },
			{ label: 'GitHub', href: 'https://github.com/karpmad99/Pizzeria-Template-Website' },
		],
	},
	{
		name: same('Gothic Roleplay'),
		description: {
			pl: 'Skrypty na serwer roleplay do Gothica pod platformę Gothic Together, tworzone zespołowo. Uczyłem się na nim Reacta i TypeScriptu pod okiem bardziej doświadczonych kolegów. Moje m.in.: lista animacji z wyszukiwarką i ulubionymi, narzędzia administratora oraz rozwój postaci zapisywany w bazie.',
			en: 'Team-built scripts for a Gothic roleplay server on the Gothic Together platform. I learned React and TypeScript on it, guided by more experienced colleagues. My parts include the animation list with search and favourites, admin tools and character progression saved to the database.',
		},
		tech: ['TypeScript', 'React', 'Tailwind', 'Prisma', 'PostgreSQL', 'Zod'],
		status: { pl: 'Projekt zespołowy', en: 'Team project' },
		links: [
			{ label: 'Gothic Together', href: 'https://gothictogether.com/' },
			{ label: 'Modding', href: '/bannerlord' },
		],
	},
	{
		name: same('Bannerlord Roleplay'),
		description: {
			pl: 'Modyfikacja multiplayer do Mount & Blade II: Bannerlord, rozwijana na bazie Persistent Empires (AGPL-3.0); ok. 40% kodu to mój wkład. Dodane m.in. zamiana mowy na tekst (Whisper), wiki w grze, organizacje do roleplay i przeprawy między miejscami.',
			en: 'Multiplayer mod for Mount & Blade II: Bannerlord, built on Persistent Empires (AGPL-3.0); about 40% of the code is my own. Added speech-to-text (Whisper), an in-game wiki, roleplay organizations and travel passages, among others.',
		},
		tech: ['C#', '.NET', 'MySQL / MariaDB', 'Whisper'],
		status: WIP,
		links: [{ label: 'Modding', href: '/bannerlord' }],
	},
	{
		name: { pl: 'Strona lokalnej pizzerii', en: 'Local pizzeria website' },
		description: {
			pl: 'Responsywna strona z menu, godzinami otwarcia, mapą po wyrażeniu zgody i prostym panelem edycji. Punkt wyjścia dla szablonu powyżej.',
			en: 'Responsive site with a menu, opening hours, consent-gated map and a simple edit panel. The starting point for the template above.',
		},
		tech: ['HTML', 'JavaScript', 'Tailwind', 'Service Worker'],
		status: { pl: 'Ukończona pierwsza wersja', en: 'First version done' },
		links: [],
	},
	{
		name: same('webRPG'),
		description: {
			pl: 'Przeglądarkowa gra RPG: postać, sklep, przygody, zadania i bestiariusz.',
			en: 'Browser RPG with a character sheet, shop, adventures, quests and a bestiary.',
		},
		tech: ['React', 'JavaScript', 'Express', 'Tailwind'],
		status: PAUSED,
		side: true,
		links: [],
	},
	{
		name: same('GuessForge'),
		description: {
			pl: 'Gry w zgadywanie dla fanów serii Gothic, z kontami użytkowników.',
			en: 'Guessing games for fans of the Gothic series, with user accounts.',
		},
		tech: ['Python', 'JavaScript', 'MySQL'],
		status: PAUSED,
		side: true,
		links: [],
	},
	{
		name: same('Social Login'),
		description: {
			pl: 'Aplikacja webowa z logowaniem przez Discorda (OAuth2) i panelem postaci.',
			en: 'Web app with Discord (OAuth2) sign-in and a character dashboard.',
		},
		tech: ['Java', 'Spring Boot', 'Spring Security'],
		status: PAUSED,
		side: true,
		links: [],
	},
	{
		name: same('Bubble Dragon'),
		description: {
			pl: 'Gra platformowa z dziesięcioma poziomami i grafiką generowaną w kodzie.',
			en: 'Platform game with ten levels and graphics generated in code.',
		},
		tech: ['TypeScript', 'Phaser 3', 'Vite'],
		status: PAUSED,
		side: true,
		links: [],
	},
];

export const MAIN_PROJECTS = PROJECTS.filter((project) => !project.side);
export const SIDE_PROJECTS = PROJECTS.filter((project) => project.side);
