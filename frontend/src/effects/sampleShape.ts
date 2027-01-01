export interface Point {
	x: number;
	y: number;
}

/** Rysuje napis poza ekranem i zwraca punkty leżące na jego pikselach (środek = 0,0). */
export function sampleShape(text: string, size: number, gap = 4): Point[] {
	// Okno bywa chwilowo zerowe (karta w tle), a getImageData rzuca wtedy wyjątek.
	if (!text || size < 1) return [];
	const canvas = document.createElement('canvas');
	canvas.width = canvas.height = size;
	const ctx = canvas.getContext('2d', { willReadFrequently: true });
	if (!ctx) return [];

	const fontSize = size * (text.length > 2 ? 0.42 : 0.62);
	ctx.font = `800 ${fontSize}px Inter, system-ui, sans-serif`;
	ctx.textAlign = 'center';
	ctx.textBaseline = 'middle';
	ctx.fillText(text, size / 2, size / 2);

	const { data } = ctx.getImageData(0, 0, size, size);
	const points: Point[] = [];
	for (let y = 0; y < size; y += gap) {
		for (let x = 0; x < size; x += gap) {
			if ((data[(y * size + x) * 4 + 3] ?? 0) > 128) points.push({ x: x - size / 2, y: y - size / 2 });
		}
	}
	return points;
}
