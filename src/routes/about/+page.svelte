<script lang="ts">
	import guitar from '$lib/ascii/guitar.txt?raw';
	import Pastimes from '$lib/Pastimes.svelte';
	import { Email } from '$lib/Constants';
</script>

<svelte:head>
	<title>About, Satwik Misra</title>
	<meta
		name="description"
		content="About Satwik Misra: product, software, guitar, travel and Boston sports."
	/>
</svelte:head>

<div class="about">
	<div>
		<h1>About</h1>
		<p class="lead">
			I’m a product manager in Cambridge, Massachusetts. I studied computer science at Northeastern,
			with a concentration in AI, and had several internships and co-ops as a software engineer
			(almost 1.5 years!) before deciding to move into product post-grad.
		</p>

		<h2>What I like the most about my job</h2>
		<p>
			Finding the problems that affect customers most, turning an idea into something tangible, and
			making it hold up at scale. Having written software helps, because I can prototype an idea
			myself and put it in front of people early. Being able to see the engineering perspective has
			greatly helped me out as I make a different set of decisions in product.
		</p>
		<p>
			I also closely follow finance and financial markets, and I care deeply about making financial
			education easier for everyone.
		</p>

		<h2>Outside work</h2>
		<p>
			In my free time, I'll probably be deciding what hobby to pick up next. My current favorite
			pastimes are...
		</p>
		<Pastimes />
		<p>As a native Bostonian, I'm a huge fan of the Patriots, Sox and Celtics.</p>
		<p>
			Travel is one of my biggest passions. I’ve been to 14 countries so far and plan to eventually
			reach all seven continents. I’m learning French, improving my Hindi, and I love making and
			listening to music, mostly hip-hop and R&B.
		</p>
		<p>If any of that sounds like you, <a href="mailto:{Email}">say hello</a>.</p>
	</div>

	<div class="art" role="img" aria-label="An electric guitar drawn in text characters">
		<pre class="ascii" aria-hidden="true">{guitar}</pre>
	</div>
</div>

<style>
	.about {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		gap: 3rem 4rem;
		align-items: center;
	}

	h2 {
		margin: 2.5rem 0 0.75rem;
	}

	pre {
		font-size: clamp(9px, 1vw, 12px);
	}

	@media (max-width: 60rem) {
		.about {
			grid-template-columns: minmax(0, 1fr);
		}

		.art {
			justify-self: center;
		}

		pre {
			/* 59 columns, kept inside the narrowest phones */
			font-size: min(12px, 2.4vw);
		}
	}
</style>
