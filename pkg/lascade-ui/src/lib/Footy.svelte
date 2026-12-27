<script lang="ts">
	import pkgMono from '../../../../package.json' with { type: 'json' };
	import pkgLib from '../../../lascade-lib/package.json' with { type: 'json' };
	import pkgUi from '../../package.json' with { type: 'json' };
	//import pkgSrv from '../../../lascade-srv/package.json' with { type: 'json' };
</script>

<section>
	<h3>Versions</h3>
	<ol>
		<li>lascade-mono: V{pkgMono.version}</li>
		<li>lascade-lib: V{pkgLib.version}</li>
		<li>lascade-ui: V{pkgUi.version}</li>
		<!--li>lascade-srv: V{pkgSrv.version}</li-->
	</ol>
	<h3>Liens</h3>
	<ol>
		<li><a href="https://github.com/charlyoleg2/lascade-mono" rel="external">sources</a></li>
		<li><a href="https://charlyoleg2.github.io/lascade-mono/">Github pages</a></li>
		<li><a href="https://www.npmjs.com/package/bopac">Npm package</a></li>
	</ol>
</section>

<style>
	section {
		padding-top: 1rem;
		padding-bottom: 10rem;
		background-color: lightblue;
	}
</style>
