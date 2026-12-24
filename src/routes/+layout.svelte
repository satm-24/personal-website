<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	import routes from '$lib/NavRoutes';
	import Weather from '$lib/Weather.svelte';
	import { Email } from '$lib/Constants';

	let { children } = $props();
</script>

<Weather />

<header>
	<a class="name" href="/">
		Satwik Misra
	</a>
	<nav aria-label="Main">
		{#each routes as { href, label }}
			<a
				{href}
				target={href.startsWith('http') ? '_blank' : undefined}
				aria-current={page.url.pathname === href ? 'page' : undefined}>{label}</a
			>
		{/each}
	</nav>
</header>

<main>
	{@render children()}
</main>

<footer>
	<a href="mailto:{Email}">{Email}</a>
	<span>Weather data by <a href="https://open-meteo.com/" target="_blank">Open-Meteo</a></span>
</footer>

<style>
	header {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem 2rem;
		padding: 1.5rem 0;
	}

	.name {
		font: 500 1rem/1 var(--mono);
		text-decoration: none;
	}

	nav {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1.6rem;
		font-size: 0.9375rem;
	}

	nav a {
		padding: 0.25rem 0;
		border-bottom: 1px solid transparent;
		color: var(--weak);
		text-decoration: none;
	}

	nav a:hover,
	nav [aria-current] {
		color: var(--strong);
	}

	nav [aria-current] {
		border-color: var(--verdigris);
	}

	footer {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1.5rem;
		padding: 1.5rem 0 1.4rem;
		color: var(--weak);
		font-size: 0.875rem;
	}

	footer a {
		color: inherit;
	}

	@media (max-width: 44rem) {
		nav {
			gap: 0 0.5rem;
			font-size: 0.8125rem;
		}

		nav a {
			padding: 0.5rem 0;
		}

		footer {
			padding-bottom: 1rem;
		}
	}
</style>
