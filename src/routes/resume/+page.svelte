<script lang="ts">
	import { Email, LinkedIn } from '$lib/Constants';

	const facts = [
		['Now', 'Product Manager at Cognex, on the In-Sight 2D line of machine vision cameras'],
		['Before', 'Software internships at MathWorks, Fidelity Investments and Entrust'],
		[
			'Education',
			'BS in Computer Science with a concentration in AI, Northeastern University, 2024. Magna Cum Laude, Honors Program'
		],
		['Certification', 'Pragmatic Institute, PMC Level II, 2025'],
		[
			'Product',
			'Roadmapping, prioritization, customer discovery, user research, requirements, go-to-market, market sizing'
		],
		['AI', 'Prototyping with Claude Code, agentic workflows, MCP, prompt engineering'],
		['Technical', 'SQL, Python, REST APIs, TypeScript, JavaScript, Java, C++']
	];
</script>

<svelte:head>
	<title>Resume, Satwik Misra</title>
	<meta name="description" content="Satwik Misra’s background at a glance." />
</svelte:head>

<h1>Resume</h1>
<p class="lead">
	The short version is below. For the full one, email me and I’ll send the latest PDF.
</p>
<div class="links">
	<a class="button" href="mailto:{Email}?subject=Resume%20request">Email me for the PDF</a>
	<a href={LinkedIn}>LinkedIn</a>
</div>

<dl class="rows">
	{#each facts as [label, value]}
		<div class="row">
			<dt>{label}</dt>
			<dd>{value}</dd>
		</div>
	{/each}
</dl>

<style>
	.links {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem 1.6rem;
		margin-top: 1.75rem;
	}

	.row {
		padding: 1.1rem 0;
	}

	dt {
		color: var(--strong);
		font-weight: 600;
	}

	dd {
		margin: 0;
		max-width: 62ch;
	}
</style>
