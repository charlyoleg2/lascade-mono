<script lang="ts">
	import Menu from './Menu.svelte';
	import Footy from './Footy.svelte';
</script>

<Menu />
<h1>Lascade collecteur</h1>

<Menu bottom={true} />
<Footy />

<style>
	h1 {
		color: blue;
	}
</style>
