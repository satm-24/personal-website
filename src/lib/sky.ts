import type { Kind } from './weather';

const RAMP = '.:-=+*oOXB@';
const CLOUDS = [
	`          .:=++=:.
      .:=+*ooo*+=-:..
   .-=+*ooOOOOoo*++++=-.
 .:-=++**oooo**+++===--::.
   ..::---====---:::..`,
	`       .:=+=:.  ..
   .:=+*ooo*+==++=:.
 .-=+**oooo**+++==--:.
   ..:::----:::..`
].map((c) => c.split('\n'));

type Bit = {
	x: number;
	y: number;
	speed: number;
	size: number;
	alpha: number;
	phase: number;
	glyph: string;
	art: number;
};

const COLORS = {
	snow: '#e4eaea',
	rain: '#93abbd',
	storm: '#93abbd',
	cloudy: '#a9b1b0',
	fog: '#a9b1b0'
};

/** Draws the weather in characters behind the page. Returns a function that stops it. */
export function startSky(canvas: HTMLCanvasElement, kind: Kind, night: boolean, still: boolean) {
	const ctx = canvas.getContext('2d');
	if (!ctx) return () => {};
	let w = 0;
	let h = 0;
	let bits: Bit[] = [];
	let frame = 0;
	let last = 0;

	const pick = (s: string) => s[Math.floor(Math.random() * s.length)];
	const between = (a: number, b: number) => a + Math.random() * (b - a);

	function fill() {
		const area = w * h;
		const make = (n: number, bit: (i: number) => Partial<Bit>) =>
			(bits = Array.from({ length: Math.ceil(n) }, (_, i) => ({
				x: Math.random() * w,
				y: Math.random() * h,
				speed: 0,
				size: 14,
				alpha: 0.3,
				phase: Math.random() * 6.28,
				glyph: '.',
				art: i % CLOUDS.length,
				...bit(i)
			})));

		if (kind === 'snow')
			make(area / 12000, () => ({
				speed: between(16, 42),
				size: between(10, 18),
				alpha: between(0.15, 0.5),
				glyph: pick('**+..')
			}));
		else if (kind === 'rain' || kind === 'storm')
			make(area / (kind === 'storm' ? 9000 : 15000), () => ({
				speed: between(330, 560),
				size: between(10, 15),
				alpha: between(0.12, 0.38),
				glyph: kind === 'storm' ? '/' : pick("||'")
			}));
		else if (kind === 'cloudy')
			make(w / 320 + 1, (i) => ({
				x: i * 340 + between(-60, 60),
				y: 90 + ((i * 137) % 260),
				speed: between(4, 9),
				size: between(11, 15),
				alpha: between(0.12, 0.22)
			}));
		else if (kind === 'fog')
			make(h / 46, (i) => ({
				y: i * 46 + 20,
				speed: between(-10, 10),
				alpha: between(0.07, 0.16)
			}));
		else if (night)
			make(area / 16000, () => ({
				y: Math.random() * h * 0.75,
				size: between(9, 14),
				alpha: between(0.15, 0.5),
				glyph: pick('...+*')
			}));
		else bits = [];
	}

	function text(s: string, x: number, y: number, size: number, alpha: number, color: string) {
		// not the site's mono font: canvas can't turn off ligatures, which fuse === into bars
		ctx!.font = `${size}px ui-monospace, Menlo, monospace`;
		ctx!.globalAlpha = alpha;
		ctx!.fillStyle = color;
		ctx!.fillText(s, x, y);
	}

	function sun(t: number) {
		const size = w < 700 ? 8 : 14; // tuck it into the corner on phones
		const cx = w - (w < 700 ? 45 : Math.min(w * 0.14, 170));
		const cy = w < 700 ? 60 : 190;
		for (let gy = -11; gy <= 11; gy++)
			for (let gx = -19; gx <= 19; gx++) {
				const d = Math.hypot(gx * 0.6, gy);
				const ray = Math.cos(10 * (Math.atan2(gy, gx * 0.6) + t * 0.04));
				let c = '';
				if (d < 4.6) c = RAMP[Math.min(10, Math.round((1 - d / 6.4) * 11))];
				else if (d > 5.8 && d < 9.5 + Math.sin(t * 0.6) && ray > 0.72) c = d < 7.5 ? '+' : '.';
				if (c) text(c, cx + gx * size * 0.6, cy + gy * size, size, 0.32, '#d6bd86');
			}
	}

	function draw(t: number, dt: number) {
		ctx!.clearRect(0, 0, w, h);
		if (kind === 'clear' && !night) return sun(t);
		for (const b of bits) {
			if (kind === 'snow') {
				b.y += b.speed * dt;
				if (b.y > h + 20) b.y = -20;
				text(b.glyph, b.x + Math.sin(t * 0.6 + b.phase) * 14, b.y, b.size, b.alpha, COLORS.snow);
			} else if (kind === 'rain' || kind === 'storm') {
				b.y += b.speed * dt;
				if (kind === 'storm') b.x -= b.speed * dt * 0.35;
				if (b.y > h + 20) {
					b.y = -20;
					b.x = Math.random() * w * 1.3;
				}
				text(b.glyph, b.x, b.y, b.size, b.alpha, COLORS.rain);
			} else if (kind === 'cloudy') {
				b.x += b.speed * dt;
				if (b.x > w + 40) b.x = -300;
				CLOUDS[b.art].forEach((row, i) =>
					text(row, b.x, b.y + i * b.size * 1.1, b.size, b.alpha, COLORS.cloudy)
				);
			} else if (kind === 'fog') {
				const row = '~ -  . ~~ -   - ~  . '.repeat(Math.ceil(w / 170) + 2);
				text(row, -170 + ((t * b.speed + b.phase * 50) % 170), b.y, b.size, b.alpha, COLORS.fog);
			} else {
				text(
					b.glyph,
					b.x,
					b.y,
					b.size,
					b.alpha * (0.7 + 0.3 * Math.sin(t * 0.8 + b.phase)),
					'#e4eaea'
				);
			}
		}
	}

	function tick(now: number) {
		frame = requestAnimationFrame(tick);
		const falling = kind === 'rain' || kind === 'storm' || kind === 'snow';
		if (!falling && now - last < 80) return; // slow drifts don't need 60fps
		draw(now / 1000, Math.min((now - last) / 1000, 0.1));
		last = now;
	}

	function resize() {
		const dpr = window.devicePixelRatio || 1;
		// phones resize the window as the address bar hides; don't reshuffle for that
		const sameWidth = w === window.innerWidth;
		w = window.innerWidth;
		h = window.innerHeight;
		canvas.width = w * dpr;
		canvas.height = h * dpr;
		ctx!.scale(dpr, dpr);
		if (!sameWidth) fill();
		if (still) draw(0, 0);
	}

	resize();
	window.addEventListener('resize', resize);
	if (!still) frame = requestAnimationFrame(tick);

	return () => {
		cancelAnimationFrame(frame);
		window.removeEventListener('resize', resize);
		ctx.clearRect(0, 0, w, h);
	};
}
