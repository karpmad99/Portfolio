/** Własne sprite'y 16×16. Każdy znak to jeden piksel, kropka jest przezroczysta. */
const PALETTE: Record<string, string> = {
	k: '#140d08', // kontur
	w: '#f4ecd8', // światło
	y: '#ffd75e', // żółty
	g: '#d9a441', // złoto
	o: '#e8782c', // pomarańcz
	r: '#b5371f', // czerwień
	b: '#8a5a2b', // drewno
	d: '#5a3718', // ciemne drewno
	s: '#c9d2da', // stal
	i: '#7d8894', // żelazo
	n: '#48505a', // ciemne żelazo
	e: '#5f8a4a', // zieleń
};

const LOGS = ['..kbbk....kbbk..', '...kbbbkkbbbk...', '....kddbbddk....', '..kbbbkkkkbbbk..', '..kkk......kkk..'];

const SPRITES = {
	campfire: [
		['................', '................', '.......r........', '......rr........', '......ror.......', '.....rooor..r...', '....rooyorr.....', '...rooyyoor.....', '...royywyyor....', '...royywwyor....', '....oyywwyo.....', ...LOGS],
		['................', '................', '.........r......', '........rr......', '.......ror......', '...r..rooor.....', '.....rroyoor....', '.....rooyyoor...', '....royywyyor...', '....royywwyor...', '.....oyywwyo....', ...LOGS],
	],
	book: [[
		'................', '................', '..kkkk....kkkk..', '.kwwwwkk.kkwwwk.', '.kwddwwwkwwwddk.', '.kwwwwwwkwwwwwk.', '.kwddddwkwddddk.', '.kwwwwwwkwwwwwk.', '.kwdddwwkwwdddk.', '.kwwwwwwkwwwwwk.', '.kwwwwwwkwwwwwk.', '.keeekkwkwkkeek.', '.kkkkeeekeeekkk.', '.....kkkkkkk....', '................', '................',
	]],
	chest: [[
		'................', '................', '...kkkkkkkkkk...', '..kbbgbbbbgbbk..', '.kbbbgbbbbgbbbk.', '.kbbbgbbbbgbbbk.', '.kkkkkkkkkkkkkk.', '.kggggyyyyggggk.', '.kkkkkykkykkkkk.', '.kdddgykkygdddk.', '.kdddgyyyygdddk.', '.kdddgddddgdddk.', '.kdddgddddgdddk.', '.kkkkkkkkkkkkkk.', '................', '................',
	]],
	anvil: [[
		'.......kkkk.....', '......kssssk....', '......kiiiik....', '.......kkbk.....', '.........bbk....', '..y.......bbk...', '....y......kk...', '.kkkkkkkkkkkkk..', 'ksssssssssssssk.', '.kkiiiiiiiiiik..', '...kkniiiiikk...', '.....kniiik.....', '.....kniiik.....', '....kniiiiik....', '...kniiiiiiik...', '...kkkkkkkkkk...',
	]],
	owl: [[
		'................', '...kk......kk...', '...kbk....kbk...', '...kbbkkkkbbk...', '..kbbbbbbbbbbk..', '..kbyyybbyyybk..', '..kbykybbykybk..', '..kbyyyggyyybk..', '..kbbbbggbbbbk..', '..kdbwwwwwwbdk..', '..kdbwbwwbwbdk..', '..kddwwbbwwddk..', '...kdwwwwwwdk...', '....kkgkkgkk....', '..kbbbbbbbbbbk..', '................',
	]],
	scroll: [[
		'................', '...kkkkkkkkkk...', '..kwwwwwwwwwwk..', '..kkkwwwwwwwwk..', '....kwddddddwk..', '....kwwwwwwwwk..', '....kwdddddwwk..', '....kwwwwwwwwk..', '....kwddddddwk..', '....kwwwwwwwwk..', '....kwddwrrwwk..', '....kwwwrrrrwk..', '..kkkwwwrrrrkk..', '.kwwwkkkkrrwwk..', '..kkkkkkkkkkk...', '................',
	]],
};

export type SpriteName = keyof typeof SPRITES;

function Frame({ rows }: { rows: string[] }) {
	return (
		<>
			{rows.flatMap((row, y) =>
				[...row].map((pixel, x) =>
					PALETTE[pixel] ? <rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" fill={PALETTE[pixel]} /> : null,
				),
			)}
		</>
	);
}

/** Okienko jak z ekwipunku w starej grze; zawartość zależy od wskazanej zakładki. */
export function PixelArt({ name, color }: { name: SpriteName; color: string }) {
	const frames = SPRITES[name];
	return (
		<div className="pixel-window mx-auto flex aspect-square w-full max-w-[17rem] items-center justify-center border-4 border-line bg-panel p-6" style={{ boxShadow: `inset 0 0 0 4px rgb(var(--bg)), 0 0 40px -12px ${color}` }}>
			<svg key={name} viewBox="0 0 16 16" shapeRendering="crispEdges" className={`h-full w-full ${frames.length > 1 ? '' : 'pixel-bob'}`}>
				{frames.map((rows, index) => (
					<g key={index} className={frames.length > 1 ? 'pixel-frame' : undefined}>
						<Frame rows={rows} />
					</g>
				))}
			</svg>
		</div>
	);
}
