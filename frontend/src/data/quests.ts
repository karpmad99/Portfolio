import type { Slide } from '../components/Carousel';
import type { Localized } from './projects';

const both = (pl: string, en: string): Localized => ({ pl, en });

export interface Quest {
	id: string;
	title: string;
	status: 'active' | 'done';
	summary: Localized;
	/** Wpisy w dzienniku: co zrobiłem albo czego się nauczyłem. */
	notes: Localized[];
	images?: Slide[];
	links: { label: Localized; href: string }[];
}

export const JOURNAL = {
	title: both('Dziennik', 'Journal'),
	lead: both(
		'Moje mody i serwery do gier, spisane jak zadania w dzienniku z Gothica.',
		'My game mods and servers, written down like quests in a Gothic journal.',
	),
	groups: {
		active: both('Aktywne', 'Active'),
		done: both('Zakończone', 'Completed'),
	},
};

export const QUESTS: Quest[] = [
	{
		id: 'bannerlord',
		title: 'Bannerlord Roleplay',
		status: 'active',
		summary: both(
			'Sieciowy mod roleplay do Mount & Blade II: Bannerlord. Rozwijam go na bazie Persistent Empires (AGPL-3.0), a ok. 40% kodu to mój wkład. Pracuję z Claude Code.',
			'A multiplayer roleplay mod for Mount & Blade II: Bannerlord. I develop it on top of Persistent Empires (AGPL-3.0), and about 40% of the code is my own. I work with Claude Code.',
		),
		notes: [
			both('Zamiana mowy na tekst: gracz mówi, Whisper spisuje, a tekst trafia do pola czatu.', 'Speech to text: the player talks, Whisper transcribes and the words land in the chat line.'),
			both('Wiki w grze, którą czytają wszyscy, a pisze Mistrz Gry.', 'An in-game wiki that everyone reads and the Game Master writes.'),
			both('Organizacje graczy i frakcje fabularne z rolami i uprawnieniami.', 'Player organisations and story factions with roles and rights.'),
			both('Przeprawy między światami z kolejką, gdy świat jest pełny.', 'Passages between worlds, with a queue when a world is full.'),
			both('Łodzie, cyrulik jako postać niezależna i mówienie w imieniu NPC.', 'Boats, a non-player medic and speaking on behalf of NPCs.'),
		],
		links: [{ label: both('Kod na GitHubie', 'Code on GitHub'), href: 'https://github.com/karpmad99/Bannerlord-Roleplay' }],
	},
	{
		id: 'gothic-roleplay',
		title: 'Gothic Roleplay',
		status: 'done',
		summary: both(
			'Skrypty na serwer roleplay do Gothica, który miał stanąć na platformie Gothic Together. Projekt zespołowy: to tu uczyłem się Reacta i TypeScriptu pod okiem bardziej doświadczonych kolegów.',
			'Scripts for a Gothic roleplay server meant to run on the Gothic Together platform. A team project: this is where I learned React and TypeScript, guided by more experienced colleagues.',
		),
		notes: [
			both('Lista animacji z wyszukiwarką, ulubionymi i obsługą z klawiatury.', 'An animation list with search, favourites and keyboard control.'),
			both('Narzędzia administratora: komendy czatu, bany w bazie, lista banów i strona z pomocą. Formularz na React Hook Form i Zod.', 'Admin tools: chat commands, bans stored in the database, a ban list and a help page. The form uses React Hook Form and Zod.'),
			both('Rozwój umiejętności rzemieślniczych zapisywany w PostgreSQL przez Prisma i wymagania atrybutów przy wytwarzaniu.', 'Crafting skill upgrades saved to PostgreSQL through Prisma, plus attribute requirements for crafting.'),
		],
		links: [{ label: both('Gothic Together', 'Gothic Together'), href: 'https://gothictogether.com/' }],
	},
	{
		id: 'historia-kolonii',
		title: 'Historia Kolonii 3',
		status: 'done',
		images: [
			{ src: '/images/historia-kolonii/1.webp', alt: both('Dwie postacie w bibliotece', 'Two characters in a library') },
			{ src: '/images/historia-kolonii/2.webp', alt: both('Strażnicy przy tronie', 'Guards beside a throne') },
			{ src: '/images/historia-kolonii/3.webp', alt: both('Trzech zbrojnych w uliczce przy pochodniach', 'Three armed men in a torch-lit alley') },
			{ src: '/images/historia-kolonii/4.webp', alt: both('Dwóch mężczyzn przy beczkach w drewnianej chacie', 'Two men by barrels in a wooden hut') },
			{ src: '/images/historia-kolonii/5.webp', alt: both('Zbiórka graczy na dziedzińcu', 'Players gathered in a courtyard') },
		],
		summary: both(
			'Serwer do Gothica, nad którym dużo pracowałem w czasie studiów. W czasach, gdy platforma praktycznie umierała i 40 graczy to było dużo, zapełniliśmy wszystkie 255 miejsc.',
			'A Gothic server I put a lot of work into during my studies. At a time when the platform was all but dying and 40 players counted as a lot, we filled all 255 slots.',
		),
		notes: [
			both('Praca z bazą danych.', 'Working with a database.'),
			both('Zarządzanie zespołem.', 'Managing a team.'),
			both('Praca na liczbach i balansowanie ekonomii gry.', 'Working with numbers and balancing the in-game economy.'),
			both('Reklama i przyciąganie graczy.', 'Advertising and bringing players in.'),
		],
		links: [{ label: both('Artykuł w GRY-Online', 'Article on GRY-Online (in Polish)'), href: 'https://www.gry-online.pl/newsroom/gothic-2-online-historia-kolonii-to-nowy-raj-dla-fanow-gorniczej/z5227d6' }],
	},
];
