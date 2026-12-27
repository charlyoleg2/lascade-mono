<script lang="ts">
	import { shortA1 } from 'lascade-lib';

	let familyName = $state('');
	let aHash = $state('');

	async function actionCalc() {
		aHash = await shortA1(familyName, 'A');
	}
</script>

<section>
	<ol>
		<li>Nom de famille d'usage:<br /><input type="text" bind:value={familyName} /></li>
		<li>Nom de famille de naissance:</li>
		<li>Prénom d'usage:</li>
		<li>Autres Prénoms:</li>
		<li>Date de naissance:</li>
		<li>Pays de naissance:</li>
		<li>Ville de naissance:</li>
		<li>Commune de résidence:</li>
		<li>Date d'inscription au lieu de résidence:</li>
	</ol>
	<button onclick={actionCalc}>Calc</button>
	<article>
		A-hash: {aHash}
	</article>
</section>
