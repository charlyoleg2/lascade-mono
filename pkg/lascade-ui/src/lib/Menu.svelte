<script lang="ts">
	import { resolve } from '$app/paths';

	interface Props {
		bottom?: boolean;
	}

	let { bottom = false }: Props = $props();
</script>

<section class={{ bottom: bottom }}>
	<a href={resolve('/')}>Citoyen</a>
	<a href={resolve('/docs')}>Docs</a>
	<a href={resolve('/collecteur')}>Collecteur</a>
</section>

<style>
	section > a {
		text-decoration: none;
		color: darkblue;
		padding: 0.5rem 2rem 0.5rem;
		margin: 0.5rem;
		border-radius: 0.5rem;
		background-color: lightblue;
	}
	section {
		display: flex;
		flex-direction: row;
		flex-wrap: nowrap;
		justify-content: space-around;
		align-items: strech;
		margin: 0;
		border-radius: 0;
		padding: 0.5rem;
		background-color: blue;
	}
	section.bottom {
		margin-top: 10rem;
	}
</style>
