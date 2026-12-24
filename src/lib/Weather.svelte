<script lang="ts">
	import { onMount } from 'svelte';
	import { cambridgeWeather, describe } from '$lib/weather';
	import { startSky } from '$lib/sky';

	let canvas: HTMLCanvasElement;
	let weather: Awaited<ReturnType<typeof cambridgeWeather>> | undefined = $state();
	let on = $state(true);

	onMount(async () => {
		on = localStorage.getItem('weather') !== 'off';
		try {
			weather = await cambridgeWeather();
		} catch {
			return; // no weather, no badge: the page is fine without it
		}
		if (import.meta.env.DEV) {
			// preview any effect locally: /?weather=73 (a WMO code), add &night=0 or &night=1
			const q = new URLSearchParams(location.search);
			if (q.has('weather')) weather = { ...weather, ...describe(Number(q.get('weather'))) };
			if (q.has('night')) weather.night = q.get('night') === '1';
		}
	});

	$effect(() => {
		document.documentElement.classList.toggle('night', !!weather?.night);
		if (weather) document.documentElement.dataset.weather = weather.kind; // the skyline's beacon reads this
		if (!weather || !on) return;
		const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
		return startSky(canvas, weather.kind, weather.night, still);
	});

	function toggle() {
		on = !on;
		localStorage.setItem('weather', on ? 'on' : 'off');
	}
</script>

<canvas bind:this={canvas} aria-hidden="true"></canvas>

{#if weather}
	<button onclick={toggle} aria-pressed={on} title={on ? 'Hide the weather' : 'Show the weather'}>
		Weather in Cambridge: <span>{weather.temp}°F, {weather.label}</span>
	</button>
{/if}

<style>
	canvas {
		position: fixed;
		inset: 0;
		z-index: -1;
		width: 100%;
		height: 100%;
		pointer-events: none;
	}

	button {
		position: fixed;
		right: 1rem;
		bottom: 1rem;
		z-index: 1;
		padding: 0.45rem 0.75rem;
		border: 1px solid var(--line);
		border-radius: 6px;
		background: var(--bg);
		color: var(--weak);
		font: 400 0.8125rem/1.4 var(--mono);
		cursor: pointer;
	}

	button:hover {
		border-color: var(--weak);
	}

	span {
		color: var(--strong);
	}

	[aria-pressed='false'] span {
		color: inherit;
	}

	@media (max-width: 60rem), (max-height: 30rem) {
		/* floating would cover the skyline and the text, so it goes after the footer */
		button {
			position: static;
			order: 1;
			align-self: flex-start;
			margin-bottom: 1.5rem;
		}
	}
</style>
