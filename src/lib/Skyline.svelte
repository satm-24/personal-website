<script lang="ts">
	import { onMount } from 'svelte';
	import skyline from '$lib/ascii/skyline.txt?raw';
	import { Tetris, COLS, ROWS } from '$lib/tetris';

	// every "o" in the drawing is a lit window
	const parts = skyline.replace(/\n$/, '').split(/(o+)/);
	const rows = skyline.split('\n');
	const W = rows[0].length;
	const H = 33;
	const GROUND = 26; // first row of the river

	const LAMP = '#d6bd86';
	const RED = '#d0766b';
	const BLUE = '#7fa6d6';
	const AWNING = '#6fae8a';
	const BRONZE = '#c98a5e';
	const PIECES = ['', '#86b7c4', '#d6bd86', '#b195c9', '#93bd93', '#d0766b', '#d39c6a', '#7f9bd0'];

	// The old Hancock building's beacon really does this, and Boston has a rhyme for it.
	const BEACON: Record<string, { color: string; flash: boolean; says: string }> = {
		clear: { color: BLUE, flash: false, says: 'steady blue, clear view' },
		cloudy: { color: BLUE, flash: true, says: 'flashing blue, clouds due' },
		fog: { color: BLUE, flash: true, says: 'flashing blue, clouds due' },
		rain: { color: RED, flash: false, says: 'steady red, rain ahead' },
		storm: { color: RED, flash: false, says: 'steady red, rain ahead' },
		snow: { color: RED, flash: true, says: 'flashing red, snow instead' }
	};

	// where each building sits in the drawing: first column, width, top row
	const places = {
		bridge: { x: 0, w: 49, top: 11 },
		club: { x: 49, w: 10, top: 9 },
		tetris: { x: 60, w: 20, top: 4 },
		hall: { x: 88, w: 41, top: 7 },
		isec: { x: 131, w: 19, top: 17 },
		pru: { x: 151, w: 12, top: 3 },
		beacon: { x: 164, w: 6, top: 12 },
		hancock: { x: 171, w: 9, top: 5 }
	};
	type Place = keyof typeof places;

	const LETTER_B = ['####.', '#...#', '#...#', '####.', '#...#', '#...#', '####.'];

	let wrap: HTMLDivElement;
	let canvas: HTMLCanvasElement;
	let hovered: Place | undefined = $state();
	let playing = $state(false);
	let touch = $state(false);
	let lines = $state(0);
	let weather = $state('');

	const at = $derived(places[playing ? 'tetris' : (hovered ?? 'tetris')]);
	const caption = $derived.by(() => {
		if (playing) return `Arrow keys to play, Esc to stop. Lines: ${lines}`;
		switch (hovered) {
			case 'bridge':
				return 'Red Line over Longfellow Bridge, one of Boston’s best views';
			case 'club':
				return 'Live music at the Cantab Lounge, Central Square';
			case 'tetris':
				return touch ? 'MIT’s Tetris building' : 'MIT’s Tetris building. Click to play!';
			case 'hall':
				return 'Cambridge City Hall';
			case 'isec':
				return 'ISEC, where I spent many late nights at Northeastern';
			case 'pru':
				return 'Prudential Tower, go Sox!';
			case 'beacon':
				return `Weather beacon: ${BEACON[weather]?.says ?? 'waiting for a forecast'}`;
			case 'hancock':
				return 'The Historic John Hancock Tower';
		}
	});

	let game: Tetris;
	let paint = () => {};

	onMount(() => {
		const ctx = canvas.getContext('2d')!;
		const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
		game = new Tetris();
		for (let i = 0; i < 260; i++) game.auto(); // start mid-game, not on an empty board

		let cw = 0;
		let ch = 0;
		let base = 0;
		let t = 0; // ticks of 100ms
		let since = 0; // ticks since the pointer reached this building
		let was: Place | undefined;
		let train = -20;

		function cell(x: number, y: number, c: string, color: string) {
			ctx.clearRect(x * cw, y * ch, cw, ch);
			ctx.fillStyle = '#0f1112';
			ctx.fillRect(x * cw, y * ch, cw + 0.5, ch + 0.5);
			ctx.fillStyle = color;
			ctx.fillText(c, x * cw, y * ch + base);
		}
		const word = (x: number, y: number, s: string, color: string) =>
			[...s].forEach((c, i) => c !== ' ' && cell(x + i, y, c, color));

		/** Relights a building's windows: `lit` picks which ones are on. */
		function windows(place: Place, lit: (x: number, y: number) => boolean, color = LAMP) {
			const { x, w, top } = places[place];
			for (let y = top; y < GROUND; y++)
				for (let i = x; i < x + w; i++)
					if ('.o'.includes(rows[y][i])) {
						const on = lit(i - x, y - top);
						cell(i, y, on ? 'o' : '.', on ? color : '#5f6664');
					}
		}

		paint = () => {
			ctx.clearRect(0, 0, canvas.width, canvas.height);

			const bright = playing || hovered === 'tetris';
			const block = (x: number, y: number, kind: number) => {
				const color = bright ? PIECES[kind] : LAMP;
				word(61 + x * 2, 7 + y, kind ? '[]' : ' .', kind ? color : '#5f6664');
				if (!kind) cell(61 + x * 2, 7 + y, ' ', color);
			};
			ctx.globalAlpha = bright ? 1 : 0.75;
			for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) block(x, y, game.board[y][x]);
			for (const [x, y] of game.cells) block(game.x + x, game.y + y, game.kind);
			ctx.globalAlpha = 1;

			const beacon = BEACON[weather];
			if (beacon) {
				const on = still || !beacon.flash || t % 20 < 12;
				word(165, 12, '(@@)', on ? beacon.color : '#5f6664');
			}

			if (train > -20) {
				const cars = '[oo|oo][oo|oo]=>';
				[...cars].forEach((c, i) => {
					const x = train + i;
					// the towers stand in front of the track
					if (x >= 0 && x < 49 && rows[18][x] === ' ') cell(x, 18, c, c === 'o' ? LAMP : RED);
				});
			}

			if (hovered === 'club') {
				const beat = still ? 8 : since;
				windows('club', (x) => (x + (beat >> 2)) % 3 > 0);
				// the green awning stutters on
				if (since > 6 || since % 3 === 0)
					for (let y = 19; y < 24; y++)
						for (let x = 49; x < 59; x++) {
							const c = rows[y][x];
							if (!' %'.includes(c)) cell(x, y, c, /[A-Z0-9]/.test(c) ? '#f1f2ef' : AWNING);
						}
				for (let n = 0; n < 4; n++) {
					const age = (beat + n * 5) % 20;
					const x = 51 + n * 2 + Math.round(Math.sin(age / 3 + n));
					cell(x, 16 - Math.floor(age / 2.3), n % 2 ? '♫' : '♪', PIECES[n + 1]);
				}
			}
			if (hovered === 'hancock') windows('hancock', (_, y) => 21 - y < since);
			if (hovered === 'beacon') windows('beacon', () => true, beacon?.color);
			if (hovered === 'pru')
				windows('pru', (x, y) => LETTER_B[(y - 8) / 2]?.[(x - 1) / 2] === '#', RED);
			if (hovered === 'hall') {
				windows('hall', (_, y) => 18 - y < since);
				word(107, 15, '(@)', RED); // the clock's face really is red
			}
			if (hovered === 'isec') {
				// the bronze fins on its round half catch the light from left to right
				const { x, top } = places.isec;
				for (let y = top; y < GROUND - 1; y++)
					for (let i = 0; i < 11; i++) {
						const c = rows[y][x + i];
						const fin = c === ')' || (i < 10 && '|(/\\'.includes(c));
						if (fin && (still || i < since)) cell(x + i, y, c, BRONZE);
					}
				windows('isec', () => true);
			}
		};

		function tick() {
			t++;
			since = hovered === was ? since + 1 : 0;
			was = hovered;
			weather = document.documentElement.dataset.weather ?? '';
			if (hovered === 'bridge' || train > -20) train = train > 49 ? -20 : train + 1;
			// it plays by itself, a little faster when someone is watching
			if (playing) {
				if (t % 3 === 0) game.step();
				lines = game.lines;
			} else if (hovered === 'tetris' ? t % 2 === 0 : !still && t % 4 === 0) game.auto();
			paint();
		}

		function resize() {
			const dpr = window.devicePixelRatio || 1;
			const { width, height } = wrap.getBoundingClientRect();
			canvas.width = width * dpr;
			canvas.height = height * dpr;
			ctx.scale(dpr, dpr);
			cw = width / W;
			ch = height / H;
			const style = getComputedStyle(wrap);
			ctx.font = `${style.fontSize} ${style.fontFamily}`;
			const m = ctx.measureText('M');
			base =
				(ch - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent;
			paint();
		}

		function point(e: PointerEvent) {
			touch = e.pointerType === 'touch';
			const box = wrap.getBoundingClientRect();
			const x = ((e.clientX - box.left) / box.width) * W;
			const y = ((e.clientY - box.top) / box.height) * H;
			hovered = (Object.keys(places) as Place[]).find((name) => {
				const p = places[name];
				return x >= p.x && x < p.x + p.w && y >= p.top && y < GROUND;
			});
		}
		// a finger lifting off also "leaves", so keep what was tapped on screen
		const leave = (e: PointerEvent) => e.pointerType !== 'touch' && (hovered = undefined);

		wrap.addEventListener('pointermove', point);
		wrap.addEventListener('pointerdown', point);
		wrap.addEventListener('pointerleave', leave);
		const watch = new ResizeObserver(resize);
		watch.observe(wrap);
		const timer = setInterval(tick, 100);
		return () => {
			clearInterval(timer);
			watch.disconnect();
		};
	});

	function play(e: MouseEvent & { currentTarget: HTMLButtonElement }) {
		// phones have no arrow keys, so there it keeps playing itself (detail is 0 for a real keyboard)
		if (touch && e.detail) return;
		e.currentTarget.focus(); // Safari doesn't focus a clicked button
		if (playing) return;
		game = new Tetris();
		playing = true;
	}

	function stop() {
		if (playing) game.think(); // hand the current piece back to the computer
		playing = false;
	}

	function key(e: KeyboardEvent & { currentTarget: HTMLButtonElement }) {
		if (!playing) return;
		if (e.key === 'ArrowLeft') game.move(-1);
		else if (e.key === 'ArrowRight') game.move(1);
		else if (e.key === 'ArrowUp') game.rotate();
		else if (e.key === 'ArrowDown') game.step();
		else if (e.key === ' ') while (game.step());
		else if (e.key === 'Escape') e.currentTarget.blur();
		else return;
		e.preventDefault();
		paint();
	}
</script>

<div class="scene">
	<div class="wrap ascii" bind:this={wrap}>
		<div
			role="img"
			aria-label="The Charles River drawn in text characters: the Longfellow Bridge, Central Square, Cambridge City Hall, Northeastern and the Boston skyline"
		>
			<pre aria-hidden="true">{#each parts as part, i}{#if i % 2}<i>{part}</i
						>{:else}{part}{/if}{/each}</pre>
		</div>
		<canvas bind:this={canvas} aria-hidden="true"></canvas>
		<button
			aria-label="Play Tetris on MIT’s Tetris building with the arrow keys"
			style:left="{(places.tetris.x / W) * 100}%"
			style:width="{(places.tetris.w / W) * 100}%"
			style:top="{(places.tetris.top / H) * 100}%"
			style:height="{((GROUND - places.tetris.top) / H) * 100}%"
			onclick={play}
			onkeydown={key}
			onfocus={() => (hovered = 'tetris')}
			onblur={() => {
				stop();
				if (hovered === 'tetris') hovered = undefined; // a tap elsewhere has already picked its building
			}}
		></button>
	</div>
	{#if caption}
		<div
			class="label"
			style:--from="{(at.x / W) * 100}%"
			style:--middle="{((at.x + at.w / 2) / W) * 100}%"
			style:--up="{((H - at.top) / H) * 100}%"
			aria-hidden="true"
		>
			<p>{caption}</p>
		</div>
	{/if}
</div>

<style>
	.scene {
		position: relative;
		container-type: inline-size;
		overflow: hidden;
		overflow: clip visible; /* labels on the tallest towers stick out of the top */
	}

	.wrap {
		position: relative;
		width: max-content;
		/* 184 columns, each 0.6em wide, fill the container */
		font-size: 0.905cqw;
	}

	pre {
		margin: 0;
		font: inherit;
		mask-image: linear-gradient(#000 82%, transparent);
	}

	i {
		font-style: normal;
		color: var(--text);
	}

	:global(.night) i {
		color: var(--lamp);
	}

	canvas {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		pointer-events: none;
	}

	button {
		position: absolute;
		padding: 0;
		border: 0;
		background: none;
		cursor: pointer;
		outline-offset: 0;
	}

	.label {
		position: absolute;
		inset: auto 0 var(--up);
		display: flex;
		padding-bottom: 6px;
		pointer-events: none;
	}

	/* starts the label at its building, and shrinks when it would run off the edge */
	.label::before {
		content: '';
		flex: 0 1 var(--from);
	}

	/* points down at the building */
	.label::after {
		content: '';
		position: absolute;
		bottom: 0;
		left: var(--middle);
		border: 6px solid transparent;
		border-top-color: var(--strong);
		border-bottom: 0;
		transform: translateX(-50%);
	}

	p {
		flex: none;
		margin: 0;
		padding: 0.2rem 0.5rem;
		border: 1px solid var(--line);
		border-radius: 4px;
		background: var(--bg);
		color: var(--strong);
		font: 400 0.75rem/1.4 var(--mono);
		white-space: nowrap;
	}

	@media (max-width: 44rem) {
		.scene {
			padding-top: 1.5rem;
		}

		.wrap {
			/* too small to read if it all fits, so crop to the 101 columns from the Cantab to Northeastern */
			font-size: min(5.6px, 1.65cqw);
			margin-left: calc(50cqw - 99.5ch);
		}

		.label {
			inset: 0 0 auto;
		}

		.label::before,
		.label::after {
			display: none;
		}

		p {
			flex-shrink: 1;
			font-size: 0.6875rem;
			white-space: normal;
		}
	}
</style>
