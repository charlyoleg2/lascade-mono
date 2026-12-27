<script lang="ts">
	import Menu from './Menu.svelte';
	import Footy from './Footy.svelte';
	import DocA from './DocA.svx';
</script>

<Menu />
<h1>Lascade documentation</h1>
<DocA />

<Menu bottom={true} />
<Footy />

<style>
	h1 {
		color: green;
	}
</style>
