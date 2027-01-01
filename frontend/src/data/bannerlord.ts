import type { Localized } from './projects';

const both = (pl: string, en: string): Localized => ({ pl, en });

export const INTRO = {
	title: 'Bannerlord Roleplay',
	lead: both(
		'Sieciowy mod roleplay do Mount & Blade II: Bannerlord. Rozwijam go na bazie Persistent Empires (AGPL-3.0), a ok. 40% kodu to mój wkład. Pracuję z Claude Code.',
		'A multiplayer roleplay mod for Mount & Blade II: Bannerlord. I develop it on top of Persistent Empires (AGPL-3.0), and about 40% of the code is my own. I work with Claude Code.',
	),
	disclaimer: both(
		'Poniżej są przeglądarkowe symulacje działania funkcji, nie zrzuty z gry.',
		'Below are browser simulations of how the features behave, not game footage.',
	),
};

export const DICTATION = {
	title: both('Mowa na tekst', 'Speech to text'),
	text: both(
		'Gracz trzyma klawisz, mówi i puszcza. Słowa trafiają do pola czatu i wysyłają się dopiero po Enterze.',
		'The player holds a key, talks and releases. The words land in the chat line and are sent only on Enter.',
	),
	hold: both('Przytrzymaj F9 lub ten przycisk', 'Hold F9 or this button'),
	listening: both('Słucham…', 'Listening…'),
	working: both('Whisper przetwarza…', 'Whisper is working…'),
	send: both('Enter, aby wysłać', 'Press Enter to send'),
	sample: both('Witaj, wędrowcze. Szukasz przeprawy na drugi brzeg?', 'Greetings, traveller. Looking for a way across the river?'),
	pipeline: [
		both('Klient: nagrywa mikrofon', 'Client: records the microphone'),
		both('Sieć: nagranie idzie na serwer', 'Network: audio goes to the server'),
		both('Serwer: whisper.cpp spisuje słowa', 'Server: whisper.cpp transcribes'),
		both('Klient: tekst w polu czatu', 'Client: text appears in the chat line'),
	],
};

export const WIKI = {
	title: both('Wiki w grze', 'In-game wiki'),
	text: both(
		'Pod klawiszem B: wpisy, które czytają wszyscy, a pisze je Mistrz Gry.',
		'Under the B key: entries everybody reads and the Game Master writes.',
	),
	open: both('Wciśnij B lub kliknij', 'Press B or click'),
	close: both('Zamknij (Esc)', 'Close (Esc)'),
	entries: [
		{ name: both('Frakcje i organizacje', 'Factions and organisations'), body: both('Frakcje fabularne mają role i uprawnienia ustawiane przez administratorów. Gracze tworzą własne organizacje, do których dołącza się tylko na zaproszenie.', 'Story factions have roles and rights set by administrators. Players run their own organisations, joined by invitation only.') },
		{ name: both('Łodzie', 'Boats'), body: both('Łódź można zwodować, przejąć ster (Shift+F na rufie) albo płynąć jako pasażer. Szkutnik sprzedaje i przechowuje łodzie.', 'Put a boat on the water, take the helm (Shift+F at the stern) or ride as a passenger. A boatman sells and keeps boats.') },
		{ name: both('Cyrulik', 'Medic'), body: both('Postać niezależna, która leczy, gdy w pobliżu brakuje graczy znających medycynę.', 'A non-player character who heals when there are too few players with medicine nearby.') },
		{ name: both('Głos postaci', 'Voice of a character'), body: both('Gracz może przemówić w imieniu postaci niezależnej. Wypowiedź jest oznaczona jako NPC.', 'A player can speak for a non-player character. The line is marked as NPC.') },
	],
};

export type Rank = 'staff' | 'supporter' | 'player';

export const PASSAGE = {
	title: both('Przeprawy i kolejka', 'Passages and the queue'),
	text: both(
		'Przejście do innego świata prosi o potwierdzenie. Gdy świat jest pełny, czeka się w kolejce: najpierw obsługa, potem wspierający.',
		'Going to another world asks for confirmation. When it is full you queue: staff first, then supporters.',
	),
	as: both('Wchodzisz jako', 'You enter as'),
	ranks: { staff: both('Obsługa', 'Staff'), supporter: both('Wspierający', 'Supporter'), player: both('Gracz', 'Player') },
	join: both('Wejdź w przeprawę', 'Enter the passage'),
	leave: both('Zrezygnuj', 'Leave'),
	you: both('Ty', 'You'),
	queue: both('Kolejka', 'Queue'),
};
