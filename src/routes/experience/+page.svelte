<script lang="ts">
	import experience from '$lib/Experience';
</script>

<svelte:head>
	<title>Experience, Satwik Misra</title>
	<meta
		name="description"
		content="Where Satwik Misra has worked, from software internships to product management at Cognex."
	/>
</svelte:head>

<h1>Experience</h1>

<div class="rows">
	{#each experience as job}
		<section class="row">
			<div>
				<div class="company">
					<img src={job.logo} alt="" width="40" height="40" />
					<h2><a href={job.url} target="_blank">{job.company}</a></h2>
				</div>
				{#if job.promotedFrom}
					<ol class="meta">
						<li>{job.role}<br />{job.dates}</li>
						<li>{job.promotedFrom.role}<br />{job.promotedFrom.dates}</li>
					</ol>
				{:else}
					<p class="meta">{job.role}<br />{job.dates}</p>
				{/if}
			</div>
			<div>
				{#each job.blurb as paragraph}
					<p>{paragraph}</p>
				{/each}
			</div>
		</section>
	{/each}
</div>

<style>
	.company {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin-bottom: 0.75rem;
	}

	img {
		padding: 4px;
		border-radius: 6px;
		background: #fff;
		object-fit: contain;
	}

	ol {
		padding: 0;
		list-style: none;
	}

	li {
		position: relative;
		padding: 0 0 1rem 1.25rem;
	}

	li:last-child {
		padding-bottom: 0;
	}

	/* a dot for each role, joined by a line */
	li::before {
		content: '';
		position: absolute;
		top: 0.4rem;
		left: 0;
		width: 9px;
		height: 9px;
		border-radius: 50%;
		background: var(--weak);
	}

	li:first-child::before {
		background: var(--verdigris);
	}

	li:not(:last-child)::after {
		content: '';
		position: absolute;
		top: calc(0.4rem + 9px);
		bottom: -0.4rem;
		left: 4px;
		width: 1px;
		background: var(--weak);
	}
</style>
