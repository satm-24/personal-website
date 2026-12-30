<script lang="ts">
	import { recent, earlier } from '$lib/Projects';
	import { Email } from '$lib/Constants';
</script>

<svelte:head>
	<title>Projects, Satwik Misra</title>
	<meta name="description" content="Products Satwik Misra has designed and built on the side." />
</svelte:head>

{#snippet list(projects: typeof recent)}
	<div class="rows">
		{#each projects as project}
			<section class="row">
				<div>
					<h2>{project.title}</h2>
					<p class="meta">{project.made}</p>
				</div>
				<div>
					<p>{project.description}</p>
					{#if project.shots}
						<div class="shots">
							{#each project.shots as shot}
								<img {...shot} class:phone={shot.height > shot.width} loading="lazy" />
							{/each}
						</div>
					{/if}
					{#if project.play}
						<p><a href={project.play} target="_blank" aria-label="Play it in your browser: {project.title}">Play it in your browser</a></p>
					{/if}
					{#if project.open}
						<p><a href={project.open} target="_blank" aria-label="Open it in your browser: {project.title}">Open it in your browser</a></p>
					{/if}
					{#if project.url}
						<p><a href={project.url} target="_blank" aria-label="{project.title} on GitHub">View on GitHub</a></p>
					{/if}
				</div>
			</section>
		{/each}
	</div>
{/snippet}

<h1>Projects</h1>
<p class="lead">
	Here are some of the side projects I’m currently working on. The first section contains projects
	I’ve built based on pain points I’ve encountered myself or heard from others, and were primarily
	“vibe-coded” using harnesses like Claude Code. The section below that contains projects I
	created during college. I separated them mainly to visualize how fast software development is
	moving (you can see how basic my college projects were compared to the stuff I can now build in a
	matter of days).
</p>
<p class="lead">
	Some of these are private for now, so <a href="mailto:{Email}">email me</a> if you’d like to see one
	in more detail.
</p>
{@render list(recent)}

<h2 class="earlier">Earlier projects</h2>
{@render list(earlier)}

<style>
	.shots {
		display: flex;
		gap: 1rem;
		margin-top: 1.25rem;
	}
	.shots img {
		min-width: 0;
		width: 36rem;
		max-width: 100%;
		height: auto;
		border: 1px solid var(--line);
		border-radius: 0.75rem;
	}
	.shots .phone {
		width: 11rem;
		border-radius: 1.25rem;
	}
	.earlier {
		margin: 3.5rem 0 -1.5rem;
		font-size: 1.5rem;
	}
</style>
