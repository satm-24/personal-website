<script lang="ts">
	import experience from '$lib/Experience';
</script>

<svelte:head>
	<title>Experience, Satwik Misra</title>
	<meta name="description" content="Where Satwik Misra has worked, from software internships to product management at Cognex." />
</svelte:head>

<h1>Experience</h1>
<p class="lead">I started out writing software and moved into product in 2024.</p>

<div class="rows">
	{#each experience as job}
		<section class="row">
			<div>
				<h2>{#if job.url}<a href={job.url}>{job.company}</a>{:else}{job.company}{/if}</h2>
				<p class="meta">{job.role}<br />{job.dates}</p>
			</div>
			<div>
				{#each job.blurb as paragraph}
					<p>{paragraph}</p>
				{/each}
			</div>
		</section>
	{/each}
</div>
