<script lang="ts">
	import { onDestroy } from 'svelte';
	import { BrowserQRCodeReader, type IScannerControls } from '@zxing/browser';

	interface Props {
		onScan?: (result: string) => void;
	}

	let { onScan }: Props = $props();

	const reader = new BrowserQRCodeReader();

	let videoElement: HTMLVideoElement;
	let controls: IScannerControls | null = null;

	let cameras: MediaDeviceInfo[] = $state([]);
	let selectedCamera = $state('');
	let isScanning = $state(false);
	let scannedResult = $state('');
	let errorMessage = $state('');

	// Retrieve available cameras
	async function loadCameras(): Promise<void> {
		try {
			const devices = await navigator.mediaDevices.enumerateDevices();

			cameras = devices.filter(
				(device): device is MediaDeviceInfo => device.kind === 'videoinput'
			);

			const rearCamera = cameras.find((camera) =>
				/back|rear|environment/i.test(camera.label)
			);

			selectedCamera = rearCamera?.deviceId ?? cameras[0]?.deviceId ?? '';
		} catch (error: unknown) {
			console.error(error);
			errorMessage = 'Unable to access available cameras.';
		}
	}

	// Start scanning
	async function startScanning() {
		if (isScanning) return;

		errorMessage = '';
		scannedResult = '';

		try {
			// Request camera permission if necessary
			if (!cameras.length) {
				await loadCameras();
			}

			isScanning = true;

			controls = await reader.decodeFromVideoDevice(
				selectedCamera || undefined,
				videoElement,
				(result, error) => {
					if (result) {
						scannedResult = result.getText();

						// Stop after successfully scanning a QR code
						stopScanning();

						onScan?.(scannedResult);
					} else if (error) {
						console.log(error);
					}
				}
			);
		} catch (error) {
			console.error(error);
			isScanning = false;
			errorMessage = 'Unable to start the camera. Please check permissions.';
		}
	}

	// Stop scanning
	function stopScanning() {
		controls?.stop();
		controls = null;
		isScanning = false;
	}

	// Switch camera
	async function switchCamera(deviceId: string) {
		selectedCamera = deviceId;

		if (isScanning) {
			stopScanning();
			await startScanning();
		}
	}

	onDestroy(() => {
		stopScanning();
	});
</script>

<div class="qr-scanner">
	<div class="scanner-header">
		<h2>QR Code Scanner</h2>

		{#if cameras.length > 1}
			<select
				value={selectedCamera}
				onchange={(event) => switchCamera(event.currentTarget.value)}
				disabled={isScanning}
			>
				{#each cameras as camera, idx (idx)}
					<option value={camera.deviceId}>
						{camera.label || `Camera ${camera.deviceId}`}
					</option>
				{/each}
			</select>
		{/if}
	</div>

	<div class="video-container">
		<video bind:this={videoElement} autoplay muted playsinline></video>

		{#if !isScanning}
			<div class="video-overlay">
				<span>Camera inactive</span>
			</div>
		{/if}

		{#if isScanning}
			<div class="scan-frame"></div>
		{/if}
	</div>

	<div class="scanner-controls">
		{#if isScanning}
			<button onclick={stopScanning}> Stop scanning </button>
		{:else}
			<button onclick={startScanning}> Start scanning </button>
		{/if}
	</div>

	{#if scannedResult}
		<div class="scan-result">
			<h3>QR Code detected!</h3>
			<p>{scannedResult}</p>

			<button onclick={startScanning}> Scan another code </button>
		</div>
	{/if}

	{#if errorMessage}
		<div class="error-message">
			{errorMessage}
		</div>
	{/if}
</div>

<style>
	.qr-scanner {
		width: 100%;
		max-width: 500px;
		margin: 0 auto;
		font-family: system-ui, sans-serif;
	}

	.scanner-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 1rem;
		margin-bottom: 1rem;
	}

	.scanner-header h2 {
		font-size: 1.25rem;
		margin: 0;
	}

	.scanner-header select {
		max-width: 200px;
		padding: 0.5rem;
	}

	.video-container {
		position: relative;
		width: 100%;
		aspect-ratio: 4 / 3;
		overflow: hidden;
		border-radius: 12px;
		background: #111;
	}

	video {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.video-overlay {
		position: absolute;
		inset: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		color: white;
		background: rgba(0, 0, 0, 0.7);
	}

	.scan-frame {
		position: absolute;
		width: 65%;
		aspect-ratio: 1;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		border: 3px solid #22c55e;
		border-radius: 12px;
		pointer-events: none;
	}

	.scanner-controls {
		display: flex;
		justify-content: center;
		margin-top: 1rem;
	}

	button {
		padding: 0.75rem 1.5rem;
		border: none;
		border-radius: 8px;
		background: #2563eb;
		color: white;
		font-size: 1rem;
		cursor: pointer;
	}

	button:hover {
		background: #1d4ed8;
	}

	.scan-result {
		margin-top: 1rem;
		padding: 1rem;
		border-radius: 8px;
		background: #dcfce7;
		color: #166534;
		overflow-wrap: anywhere;
	}

	.error-message {
		margin-top: 1rem;
		padding: 1rem;
		border-radius: 8px;
		background: #fee2e2;
		color: #991b1b;
	}
</style>
