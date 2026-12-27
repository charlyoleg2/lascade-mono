<script lang="ts">
	import CarteIdentite from './CarteIdentite.svelte';
	import Menu from './Menu.svelte';
	import Footy from './Footy.svelte';
</script>

<h1>Lascade citoyens</h1>

<h2>[C1] Cartes d'identité</h2>
<CarteIdentite />

<h2>[C2] Connections aux Collecteurs</h2>
<h2>[C3] Certifications mutuelles</h2>
<h2>[C4] Calcul du hasard</h2>
<h2>[C5] Confirmations et contrôles</h2>

<Menu bottom={true} />
<Footy />

<style>
	h1,
	h2 {
		color: coral;
	}
</style>
