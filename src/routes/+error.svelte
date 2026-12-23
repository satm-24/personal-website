<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>Page not found, Satwik Misra</title>
</svelte:head>

<h1>{page.status === 404 ? 'There’s no page here' : 'Something went wrong'}</h1>
<p class="lead">
	{page.status === 404 ? 'The link may be old or mistyped.' : 'Reload the page to try again.'}
	<a href="/">Go to the home page</a>
</p>
