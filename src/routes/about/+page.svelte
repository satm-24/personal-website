<script lang="ts">
	import guitar from '$lib/ascii/guitar.txt?raw';
	import { Email } from '$lib/Constants';
</script>

<svelte:head>
	<title>About, Satwik Misra</title>
	<meta name="description" content="About Satwik Misra: product, software, guitar, travel and Boston sports." />
</svelte:head>

<div class="about">
	<div>
		<h1>About</h1>
		<p class="lead">
			I’m a product manager in Cambridge, Massachusetts. I studied computer science at Northeastern,
			with a concentration in AI, and interned as a software engineer before moving into product.
		</p>

		<h2>What I like about the work</h2>
		<p>
			Finding the problems that affect customers most, turning an idea into something real, and
			making it hold up at scale. Having written software helps, because I can prototype an idea
			myself and put it in front of people early.
		</p>
		<p>
			I also follow financial markets, and I care about making financial education easier for
			everyone to get.
		</p>

		<h2>Outside work</h2>
		<p>
			I played baseball for most of my childhood, and as a true Bostonian I follow the Patriots, Sox
			and Celtics. I’m getting back into electric guitar, and will one day shred like Prince.
		</p>
		<p>
			I’ve been to 12 countries so far and plan to reach all seven continents, Antarctica included.
			I’m learning French, improving my Hindi, and I love making and listening to music, mostly
			hip-hop and R&B.
		</p>
		<p>If any of that sounds like you too, <a href="mailto:{Email}">say hello</a>.</p>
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
