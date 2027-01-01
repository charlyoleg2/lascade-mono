<script lang="ts">
	import type { tErrField, tValidCitoyen } from 'lascade-lib';
	import { cErrField0, validCitoyen, genOneCitoyen, genAllCitoyen, shortify } from 'lascade-lib';
	// svelte component
	import QRCode from '@castlenine/svelte-qrcode';

	// inputs
	let familyNameCurrent = $state('');
	let familyNameBirth = $state('');
	let firstName = $state('');
	let otherName = $state('');
	let birthDate = $state('2000-01-01');
	let birthCountry = $state('');
	let birthCity = $state('');
	let residenceCity = $state('');
	let residenceRegistrationDate = $state('2000-01-01');
	// outputs
	let valOk = $state(true);
	let valErr = $state('');
	let valErrField: tErrField = $state(cErrField0);
	let aHash = $state('');
	let bHash = $state('');
	let dHash = $state('');

	async function actionCalc() {
		const valCitoyen: tValidCitoyen = validCitoyen(
			familyNameCurrent,
			familyNameBirth,
			firstName,
			otherName,
			birthDate,
			birthCountry,
			birthCity,
			residenceCity,
			residenceRegistrationDate
		);
		valOk = valCitoyen.ok;
		const preErrMsg = valOk ? '' : 'ERR034: ';
		valErr = preErrMsg + valCitoyen.errMsg;
		valErrField = valCitoyen.errField;
		const oneC = await genOneCitoyen(valCitoyen.citoyen);
		aHash = shortify(oneC.hashA);
		bHash = shortify(oneC.hashB);
		//console.log(`dbg043: hashA-len: ${oneC.hashA.length} hashB-len: ${oneC.hashB.length}`);
		const allC = await genAllCitoyen([valCitoyen.citoyen]);
		dHash = shortify(allC.hashD);
	}
</script>

<section>
	<ol>
		<li>
			<span class={{ warn: valErrField.familyNameCurrent }}>Nom de famille d'usage:</span>
			<br /><input type="text" bind:value={familyNameCurrent} />
		</li>
		<li>
			<span class={{ warn: valErrField.familyNameBirth }}>Nom de famille de naissance:</span>
			<br /><input type="text" bind:value={familyNameBirth} />
		</li>
		<li>
			<span class={{ warn: valErrField.firstName }}>Prénoms d'usage:</span>
			<br /><input type="text" bind:value={firstName} />
		</li>
		<li>
			<span class={{ warn: valErrField.otherName }}>Autres prénoms:</span>
			<br /><input type="text" bind:value={otherName} />
		</li>
		<li>
			<span class={{ warn: valErrField.birthDate }}>Date de naissance:</span>
			<br /><input type="date" bind:value={birthDate} />
		</li>
		<li>
			<span class={{ warn: valErrField.birthCountry }}>Pays de naissance:</span>
			<br /><input type="text" bind:value={birthCountry} />
		</li>
		<li>
			<span class={{ warn: valErrField.birthCity }}>Ville de naissance:</span>
			<br /><input type="text" bind:value={birthCity} />
		</li>
		<li>
			<span class={{ warn: valErrField.residenceCity }}>Commune de résidence:</span>
			<br /><input type="text" bind:value={residenceCity} />
		</li>
		<li>
			<span class={{ warn: valErrField.residenceRegistrationDate }}>
				Date d'inscription au lieu de résidence:
			</span>
			<br /><input type="date" bind:value={residenceRegistrationDate} />
		</li>
	</ol>
	<div class="buttons">
		<button onclick={actionCalc}>Save</button>
		<!--button onclick={actionCalc}>Cancel</button-->
	</div>
	<p class="errMsg">{valErr}</p>
	<p>A-hash: {aHash}</p>
	<p>B-hash: {bHash}</p>
	<p>D-hash: {dHash}</p>
	{#if dHash !== ''}
		<QRCode data={dHash} anchorsOuterColor="red" anchorsInnerColor="blue" />
	{/if}
</section>

<style>
	p.errMsg {
		background-color: yellow;
	}
	li > span.warn {
		background-color: hotPink;
	}
	div.buttons > button {
		color: darkblue;
		padding: 0.5rem 2rem 0.5rem;
		margin: 0.5rem;
		border-radius: 0.5rem;
		border-width: 0;
		background-color: lightSeaGreen;
	}
	div.buttons {
		display: flex;
		flex-direction: row;
		flex-wrap: nowrap;
		justify-content: space-between;
		align-items: strech;
		margin: 0;
		border-radius: 0;
		padding: 0.5rem;
		background-color: lightGreen;
	}
</style>
