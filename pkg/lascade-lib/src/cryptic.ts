// cryptic.ts

//import { getKeyPair } from './localKey.ts';

function str2Buf(aStr: string): ArrayBuffer {
	const stringEncoder = new TextEncoder();
	const msgUint8 = stringEncoder.encode(aStr);
	const rBuf = new ArrayBuffer(msgUint8.byteLength);
	new Uint8Array(rBuf).set(msgUint8);
	return rBuf;
}

function binomeA1(aByte: number): string {
	// 10 * 25 = 260 > 256 -> Z6, Z7, Z8, Z9 are never used
	const one = Math.floor(aByte / 10);
	const two = aByte - one * 10;
	const char1 = String.fromCharCode('A'.charCodeAt(0) + one);
	const char2 = String.fromCharCode('0'.charCodeAt(0) + two);
	const rStr = char1 + char2;
	return rStr;
}

function binome1A(aByte: number): string {
	// 25 * 10 = 260 > 256 -> 9W, 9X, 9Y, 9Z are never used
	const one = Math.floor(aByte / 26);
	const two = aByte - one * 26;
	//console.log(`dbg017: ${aByte}  ${one}  ${two}`);
	const char1 = String.fromCharCode('0'.charCodeAt(0) + one);
	const char2 = String.fromCharCode('A'.charCodeAt(0) + two);
	const rStr = char1 + char2;
	return rStr;
}

function buf2A1(aBuf: ArrayBuffer, aFirst: string): string {
	let rHashLongStr: string;
	const letterFirst = aFirst.length === 1 ? false : true;
	// SHA-1, SHA-256, SHA-384, SHA-512
	//const rHashStr = new Uint8Array(aBuf).toHex();
	const hashArray = Array.from(new Uint8Array(aBuf));
	if (letterFirst) {
		rHashLongStr = hashArray.map((bb) => binomeA1(bb)).join('');
	} else {
		rHashLongStr = aFirst[0] + aFirst[0] + hashArray.map((bb) => binome1A(bb)).join('');
	}
	return rHashLongStr;
}

function shortify(aLong: string): string {
	const letterFirst = aLong[0] === aLong[1] ? false : true;
	const rShort = letterFirst ? aLong.slice(0, 10) : aLong.slice(1, 11);
	return rShort;
}

async function digestA1(aStr: string, aFirst: string): Promise<string> {
	const msgBuf = str2Buf(aStr);
	const hashBuf = await globalThis.crypto.subtle.digest('SHA-256', msgBuf);
	const rHashStr = buf2A1(hashBuf, aFirst);
	return rHashStr;
}

async function signatureA1(aStr: string, aKey: CryptoKeyPair, aFirst: string): Promise<string> {
	const msgBuf = str2Buf(aStr);
	const signatureBuf = await globalThis.crypto.subtle.sign(
		{
			name: 'ECDSA',
			hash: { name: 'SHA-384' }
		},
		aKey.privateKey,
		msgBuf
	);
	const rSignatureStr = buf2A1(signatureBuf, aFirst);
	return rSignatureStr;
}

export { shortify, digestA1, signatureA1 };
