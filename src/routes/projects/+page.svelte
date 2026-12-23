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
					{#if project.url}
						<p><a href={project.url} aria-label="{project.title} on GitHub">View on GitHub</a></p>
					{/if}
				</div>
			</section>
		{/each}
	</div>
{/snippet}

<h1>Projects</h1>
<p class="lead">
	Things I build for problems I run into myself, from first idea to working product. These three are
	private for now, so <a href="mailto:{Email}">email me</a> if you’d like to see one.
</p>
{@render list(recent)}

<h2 class="earlier">Earlier projects</h2>
{@render list(earlier)}

<style>
	.earlier {
		margin: 3.5rem 0 -1.5rem;
		font-size: 1.5rem;
	}
</style>
