<script lang="ts">
	import Skyline from '$lib/Skyline.svelte';
	import { Cognex, Email, GitHub, LinkedIn } from '$lib/Constants';
</script>

<svelte:head>
	<title>Satwik Misra, Product Manager at Cognex</title>
	<meta
		name="description"
		content="Satwik Misra is a product manager at Cognex in Cambridge, Massachusetts, launching smart cameras and AI software for manufacturers."
	/>
</svelte:head>

<h1>Product Manager at <a href={Cognex} target="_blank">Cognex</a></h1>
<p class="lead">
	I build products that use industrial AI to solve the problems that matter most on the factory
	floor.
</p>
<div class="links">
	<a class="button" href="/experience">See my experience</a>
	<a href="mailto:{Email}">Email</a>
	<a href={LinkedIn} target="_blank">LinkedIn</a>
	<a href={GitHub} target="_blank">GitHub</a>
</div>

<Skyline />

<style>
	h1 {
		font-size: clamp(2.5rem, 6.6vw, 4.5rem);
		font-weight: 500;
		line-height: 1;
		letter-spacing: -0.05em;
	}

	h1 a {
		text-decoration-thickness: 2px;
		text-underline-offset: 0.14em;
	}

	.lead {
		max-width: 46ch;
		margin-top: 1.5rem;
	}

	.links {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem 1.5rem;
		margin: 2rem 0;
	}

	/* phones: button on its own row, the three links together below it */
	@media (max-width: 30rem) {
		.links {
			display: grid;
			grid-template-columns: repeat(3, auto);
			justify-content: start;
		}

		.links .button {
			grid-column: 1 / -1;
			justify-self: start;
		}
	}
</style>
