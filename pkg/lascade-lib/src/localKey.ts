// localKey.ts

async function getKeyPair(): Promise<CryptoKeyPair> {
	const rKeyPair = await globalThis.crypto.subtle.generateKey(
		{
			name: 'ECDSA',
			namedCurve: 'P-384'
		},
		true,
		['sign', 'verify']
	);
	return rKeyPair;
}

export { getKeyPair };
