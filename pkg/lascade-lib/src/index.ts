// lascade-lib index.ts

async function abc(aStr: string): Promise<string> {
	const stringEncoder = new TextEncoder();
	const msgUint8 = stringEncoder.encode(aStr);
	// SHA-1, SHA-256, SHA-384, SHA-512
	const hashBuffer = await globalThis.crypto.subtle.digest('SHA-256', msgUint8);
	//const rHashHex = new Uint8Array(hashBuffer).toHex();
	const hashArray = Array.from(new Uint8Array(hashBuffer));
	const rHashStr = hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
	return rHashStr;
}

export { abc };
//export * from './recipeZod.ts';
