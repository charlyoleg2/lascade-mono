<script lang="ts">
	import { shortA1 } from 'lascade-lib';

	let familyName = $state('');
	let aHash = $state('');

	async function actionCalc() {
		aHash = await shortA1(familyName, 'A');
	}
</script>

<section>
	Family name: <input type="text" bind:value={familyName} />
	<button onclick={actionCalc}>Calc</button>
	A-hash: {aHash}
</section>
