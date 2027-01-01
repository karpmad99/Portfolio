import type { Localized } from './projects';

const both = (pl: string, en: string): Localized => ({ pl, en });

export const GOTHIC = {
	title: 'Gothic Roleplay',
	lead: both(
		'Skrypty na serwer roleplay do Gothica, który miał stanąć na platformie Gothic Together. Projekt zespołowy: to tu uczyłem się Reacta i TypeScriptu pod okiem bardziej doświadczonych kolegów.',
		'Scripts for a Gothic roleplay server meant to run on the Gothic Together platform. A team project: this is where I learned React and TypeScript, guided by more experienced colleagues.',
	),
};

export const HISTORY = {
	text: both(
		'Wcześniej przez lata pracowałem nad serwerami Gothica na innych platformach. Na Historii Kolonii 3, przy której pracowałem, zapełniliśmy wszystkie 255 miejsc.',
		'Before that I spent years working on Gothic servers on other platforms. On Historia Kolonii 3, which I worked on, we filled all 255 player slots.',
	),
	link: both('Artykuł o Historii Kolonii w GRY-Online', 'Article about Historia Kolonii on GRY-Online (in Polish)'),
	href: 'https://www.gry-online.pl/newsroom/gothic-2-online-historia-kolonii-to-nowy-raj-dla-fanow-gorniczej/z5227d6',
};

export const ANIMS = {
	title: both('Lista animacji', 'Animation list'),
	text: both(
		'Moja część interfejsu: wyszukiwarka, ulubione i obsługa z klawiatury. Poniżej uproszczona wersja napisana na potrzeby portfolio.',
		'My part of the interface: search, favourites and keyboard control. Below is a simplified version written for this portfolio.',
	),
	search: both('Szukaj animacji…', 'Search animations…'),
	empty: both('Brak takiej animacji.', 'No such animation.'),
	favorite: both('Ulubiona', 'Favourite'),
	items: [
		both('Usiądź przy ognisku', 'Sit by the campfire'),
		both('Ukłoń się', 'Bow'),
		both('Oprzyj się o ścianę', 'Lean on the wall'),
		both('Ćwicz z mieczem', 'Train with a sword'),
		both('Wypij miksturę', 'Drink a potion'),
		both('Rozłóż ręce', 'Shrug'),
	],
};

export const GOTHIC_FEATURES = [
	{
		title: both('Narzędzia administratora', 'Admin tools'),
		text: both(
			'Komendy czatu (teleportacja, leczenie, wyrzucanie z serwera), bany zapisywane w bazie, lista banów w tabeli i strona z pomocą. Formularz bana na React Hook Form i Zod.',
			'Chat commands (teleport, heal, kick), bans stored in the database, a ban list table and a help page. The ban form uses React Hook Form and Zod.',
		),
	},
	{
		title: both('Rozwój postaci', 'Character progression'),
		text: both(
			'Ekran bohatera z rozwijaniem umiejętności rzemieślniczych, zapisywanym w PostgreSQL przez Prisma, oraz wymagania atrybutów przy wytwarzaniu przedmiotów.',
			'A hero screen for upgrading crafting skills, saved to PostgreSQL through Prisma, plus attribute requirements for crafting items.',
		),
	},
];
