<script lang="ts">
	import world from '$lib/ascii/world.txt?raw';

	// Each letter in world.txt is a country I've been to; "." is the rest of the land.
	const BLUE = '#86b7c4';
	const GOLD = '#d6bd86';
	const PURPLE = '#b195c9';
	const GREEN = '#93bd93';
	const RED = '#d0766b';
	const ORANGE = '#d39c6a';
	const countries: Record<string, { name: string; flag: string; hello: string; color: string }> = {
		U: { name: 'the USA', flag: '🇺🇸', hello: 'Hey', color: BLUE },
		C: { name: 'Canada', flag: '🇨🇦', hello: 'Bonjour-hi', color: RED },
		O: { name: 'Costa Rica', flag: '🇨🇷', hello: 'Pura vida', color: GREEN },
		P: { name: 'Peru', flag: '🇵🇪', hello: 'Hola', color: PURPLE },
		G: { name: 'Portugal', flag: '🇵🇹', hello: 'Olá', color: GREEN },
		K: { name: 'the UK', flag: '🇬🇧', hello: 'Hiya', color: PURPLE },
		F: { name: 'France', flag: '🇫🇷', hello: 'Bonjour', color: BLUE },
		N: { name: 'Norway', flag: '🇳🇴', hello: 'Hei', color: RED },
		X: { name: 'Croatia', flag: '🇭🇷', hello: 'Bok', color: BLUE },
		B: { name: 'Bosnia', flag: '🇧🇦', hello: 'Zdravo', color: ORANGE },
		Z: { name: 'Montenegro', flag: '🇲🇪', hello: 'Dobar dan', color: PURPLE },
		H: { name: 'Hungary', flag: '🇭🇺', hello: 'Szia', color: GREEN },
		R: { name: 'Romania', flag: '🇷🇴', hello: 'Bună', color: GOLD },
		T: { name: 'Turkey', flag: '🇹🇷', hello: 'Merhaba', color: RED },
		M: { name: 'Morocco', flag: '🇲🇦', hello: 'Salam', color: ORANGE },
		E: { name: 'the UAE', flag: '🇦🇪', hello: 'Marhaba', color: GREEN },
		I: { name: 'India', flag: '🇮🇳', hello: 'Namaste', color: ORANGE },
		D: { name: 'Thailand', flag: '🇹🇭', hello: 'Sawasdee', color: PURPLE },
		S: { name: 'Singapore', flag: '🇸🇬', hello: 'Apa khabar', color: RED },
		W: { name: 'Taiwan', flag: '🇹🇼', hello: 'Nǐ hǎo', color: GOLD }
	};

	const rows = world.trimEnd().split('\n');
	const W = rows[0].length;
	const H = rows.length;
	const runs = rows.map((row) => row.match(/(.)\1*/g) ?? []);
	const cells = rows.flatMap((row, y) =>
		[...row].flatMap((id, x) => (countries[id] ? [{ id, x: x + 0.5, y: y + 0.5 }] : []))
	);

	let active: string | undefined = $state();

	// the label sits over the middle of the country's top row
	const at = $derived.by(() => {
		const top = cells.find((c) => c.id === active);
		if (!top) return;
		const xs = cells.filter((c) => c.id === active && c.y === top.y).map((c) => c.x);
		return { x: ((xs[0] + xs[xs.length - 1]) / 2 / W) * 100, y: ((top.y - 0.5) / H) * 100 };
	});

	/** Picks the closest country within a few cells, since some are only one cell big. */
	function point(e: PointerEvent & { currentTarget: HTMLElement }) {
		const box = e.currentTarget.getBoundingClientRect();
		const x = ((e.clientX - box.left) / box.width) * W;
		const y = ((e.clientY - box.top) / box.height) * H;
		let best = 3;
		active = undefined;
		for (const c of cells) {
			const d = Math.hypot(c.x - x, c.y - y);
			if (d < best) [best, active] = [d, c.id];
		}
	}
	// a finger lifting off also "leaves", so keep what was tapped on screen
	const leave = (e: PointerEvent) => e.pointerType !== 'touch' && (active = undefined);
</script>

<div class="world">
	<div
		class="map"
		role="img"
		aria-label="A flat world map drawn in text characters, with the countries I’ve been to in color"
		onpointermove={point}
		onpointerdown={point}
		onpointerleave={leave}
	>
		<pre
			class="ascii"
			class:dim={active}
			aria-hidden="true">{#each runs as row}{#each row as run}{@const c =
						countries[run[0]]}{#if c}<b class:on={active === run[0]} style:color={c.color}
							>{' '.repeat(run.length)}</b
						>{:else}{run.replaceAll('.', '+')}{/if}{/each}{'\n'}{/each}</pre>
		{#if active && at}
			<p class="label" style:--x="{at.x}%" style:--y="{at.y}%" aria-hidden="true">
				{countries[active].hello} from {countries[active].name}
			</p>
		{/if}
	</div>

	<div class="flags" role="group" aria-label="Countries I’ve been to">
		{#each Object.entries(countries) as [id, { name, flag, hello }]}
			<button
				class:on={active === id}
				aria-label="{hello} from {name}"
				onpointerenter={() => (active = id)}
				onpointerleave={leave}
				onclick={() => (active = id)}
				onfocus={() => (active = id)}
				onblur={() => (active = undefined)}>{flag}</button
			>
		{/each}
	</div>
</div>

<style>
	.world {
		container-type: inline-size;
	}

	.map {
		position: relative;
		width: max-content;
	}

	pre {
		/* 120 columns, each 0.6em wide, fill the container; square cells keep the map in proportion */
		font-size: calc(100cqw / 72);
		line-height: 0.6;
		color: #6a726f;
	}

	/* a solid dot behind each space, because the site's font has no round one */
	b {
		display: inline-block;
		height: 0.6em;
		vertical-align: top;
		background: radial-gradient(circle closest-side, currentColor 85%, transparent) 0 0 / 0.6em
			0.6em;
		transition: opacity 0.15s;
	}

	.dim b:not(.on) {
		opacity: 0.35;
	}

	.label {
		position: absolute;
		left: var(--x);
		bottom: calc(100% - var(--y) + 8px);
		/* shifts by its own position, so it never runs off either edge */
		transform: translateX(calc(-1 * var(--x)));
		margin: 0;
		padding: 0.2rem 0.5rem;
		border: 1px solid var(--line);
		border-radius: 4px;
		background: var(--bg);
		color: var(--strong);
		font: 400 0.75rem/1.4 var(--mono);
		white-space: nowrap;
		pointer-events: none;
	}

	/* points down at the country */
	.label::after {
		content: '';
		position: absolute;
		top: 100%;
		left: var(--x);
		border: 5px solid transparent;
		border-top-color: var(--strong);
		border-bottom: 0;
		transform: translateX(-50%);
	}

	.flags {
		display: grid;
		grid-template-columns: repeat(10, auto);
		justify-content: center;
		margin-top: 1.25rem;
	}

	button {
		padding: 0.25rem min(0.4rem, 1cqw);
		border: 0;
		background: none;
		font-size: 1.25rem;
		line-height: 1.2;
		cursor: pointer;
		transition: transform 0.15s;
	}

	button.on {
		transform: scale(1.35);
	}

	@media (prefers-reduced-motion: reduce) {
		b,
		button {
			transition: none;
		}
	}
</style>
