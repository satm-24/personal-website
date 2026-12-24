<script lang="ts">
	// what flies out of the wok: color, start x, and how far and high it's tossed
	const RICE = '#f1f2ef';
	const EGG = '#f0c75e';
	const PEA = '#93bd93';
	const CARROT = '#e0915a';
	const grains = [RICE, EGG, RICE, PEA, RICE, RICE, CARROT, RICE, EGG, RICE, PEA, RICE].map(
		(color, i) => ({ color, x: 51 + i * 2.6, dx: ((i * 5) % 9) - 4, up: -12 - ((i * 11) % 19) })
	);
</script>

<ul>
	<li>
		<svg class="scene" viewBox="0 0 96 64" aria-hidden="true">
			<text class="flame" x="58" y="63" font-size="15">🔥</text>
			{#each grains as { color, x, dx, up }}
				<rect
					class="grain"
					{x}
					y="38"
					width="4"
					height="2.4"
					rx="1.2"
					fill={color}
					style:--dx="{dx}px"
					style:--up="{up}px"
				/>
			{/each}
			<g class="wok">
				<path d="M48 41 L27 36" stroke="#d39c6a" stroke-width="3.5" stroke-linecap="round" />
				<path d="M45 39 H87 C85 54 47 54 45 39 Z" fill="#5f6664" />
				<path d="M44 39.5 H88" stroke="#929996" stroke-width="2" stroke-linecap="round" />
			</g>
			<text x="0" y="50" font-size="32">🧑‍🍳</text>
		</svg>
		<p><strong>cooking</strong> (I can make a crazy fried rice)</p>
	</li>
	<li>
		<span class="scene" aria-hidden="true">
			<span class="main">📖</span>
			<span class="float" style:--x="22%">🐉</span>
			<span class="float" style:--x="46%" style:--wait="-1.2s">✨</span>
			<span class="float" style:--x="66%" style:--wait="-2.4s">🏰</span>
		</span>
		<p><strong>reading</strong> (love fantasy and historical fiction)</p>
	</li>
	<li>
		<span class="scene" aria-hidden="true">
			<span class="main strum">🎸</span>
			<span class="float note" style:--x="18%">♪</span>
			<span class="float note" style:--x="52%" style:--wait="-1.2s">♫</span>
			<span class="float note" style:--x="74%" style:--wait="-2.4s">♪</span>
		</span>
		<p><strong>playing the guitar</strong> (shout out to Marty Music)</p>
	</li>
	<li>
		<span class="scene" aria-hidden="true">
			{#each ['🏃', '🏌️', '⛷️', '🏋️'] as sport, i}
				<span class="main sport" style:--wait="{i * 1.5 - 6}s">{sport}</span>
			{/each}
		</span>
		<p>
			or <strong>being active</strong> (running, golfing, skiing, or getting a "quick" lift in)
		</p>
	</li>
</ul>

<style>
	ul {
		display: grid;
		gap: 0.75rem;
		margin: 0 0 1.5rem;
		padding: 0;
		list-style: none;
	}

	li {
		display: grid;
		grid-template-columns: 6rem minmax(0, 1fr);
		gap: 1.25rem;
		align-items: center;
	}

	p {
		margin: 0;
	}

	strong {
		color: var(--strong);
		font-weight: 500;
	}

	.scene {
		position: relative;
		display: block;
		width: 6rem;
		height: 4rem;
		overflow: visible;
		line-height: 1;
		user-select: none;
	}

	.main {
		position: absolute;
		inset: auto 0 0;
		font-size: 2rem;
		text-align: center;
	}

	.float {
		position: absolute;
		bottom: 1.9rem;
		left: var(--x);
		font-size: 0.9rem;
		animation: float 3.6s var(--wait, 0s) linear infinite;
	}

	.note {
		color: var(--lamp);
		font-size: 1.15rem;
	}

	.strum {
		animation: strum 0.9s ease-in-out infinite alternate;
	}

	.sport {
		bottom: 1rem;
		opacity: 0;
		animation: sport 6s var(--wait) infinite;
	}

	.wok {
		transform-origin: 27px 36px;
		animation: toss 1.8s ease-in-out infinite;
	}

	.grain {
		transform-box: fill-box;
		transform-origin: center;
		animation: fly 1.8s infinite;
	}

	.flame {
		transform-box: fill-box;
		transform-origin: bottom;
		animation: flicker 0.35s ease-in-out infinite alternate;
	}

	@keyframes toss {
		0%,
		80%,
		100% {
			transform: none;
		}
		12% {
			transform: rotate(5deg);
		}
		26% {
			transform: rotate(-9deg);
		}
		45% {
			transform: none;
		}
	}

	@keyframes fly {
		0%,
		20% {
			transform: none;
			animation-timing-function: ease-out;
		}
		48% {
			transform: translate(var(--dx), var(--up)) rotate(180deg);
			animation-timing-function: ease-in;
		}
		76%,
		100% {
			transform: rotate(360deg);
		}
	}

	@keyframes flicker {
		to {
			transform: scale(0.88, 1.12);
		}
	}

	@keyframes strum {
		from {
			transform: rotate(-7deg);
		}
		to {
			transform: rotate(7deg);
		}
	}

	@keyframes float {
		0% {
			opacity: 0;
			transform: none;
		}
		25%,
		60% {
			opacity: 1;
		}
		100% {
			opacity: 0;
			transform: translate(0.4rem, -1.9rem) rotate(14deg);
		}
	}

	@keyframes sport {
		0% {
			opacity: 0;
			transform: translateX(-0.75rem);
		}
		4%,
		21% {
			opacity: 1;
			transform: none;
		}
		25%,
		100% {
			opacity: 0;
			transform: translateX(0.75rem);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.scene,
		.scene * {
			animation: none;
		}

		.sport:first-child {
			opacity: 1;
		}
	}
</style>
