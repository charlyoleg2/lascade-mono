<script lang="ts">
	import Menu from '#lib/Menu.svelte';
	import Footy from '#lib/Footy.svelte';

	import type { Snippet } from 'svelte';
	interface Props {
		children: Snippet;
	}

	let { children }: Props = $props();
</script>

<Menu />
<pre>Documentation</pre>
{@render children()}

<Menu bottom={true} />
<Footy />

<style>
	pre {
		color: green;
	}
</style>
