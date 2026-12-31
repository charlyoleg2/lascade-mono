// cryptic.ts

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

function shortify(aLong: string, aFirst: string): string {
	const letterFirst = aFirst.length === 1 ? false : true;
	const rShort = letterFirst ? aLong.slice(0, 10) : aLong.slice(1, 11);
	return rShort;
}

async function digestA1(aStr: string, aFirst: string): Promise<[string, string]> {
	let rHashLongStr: string;
	const letterFirst = aFirst.length === 1 ? false : true;
	const stringEncoder = new TextEncoder();
	const msgUint8 = stringEncoder.encode(aStr);
	// SHA-1, SHA-256, SHA-384, SHA-512
	const hashBuffer = await globalThis.crypto.subtle.digest('SHA-256', msgUint8);
	//const rHashStr = new Uint8Array(hashBuffer).toHex();
	const hashArray = Array.from(new Uint8Array(hashBuffer));
	if (letterFirst) {
		rHashLongStr = hashArray.map((bb) => binomeA1(bb)).join('');
	} else {
		rHashLongStr = aFirst[0] + aFirst[0] + hashArray.map((bb) => binome1A(bb)).join('');
	}
	const rHashShortStr = shortify(rHashLongStr, aFirst);
	return [rHashLongStr, rHashShortStr];
}

async function longA1(aStr: string, aFirst: string): Promise<string> {
	const hashLS = await digestA1(aStr, aFirst);
	const rHash = hashLS[0];
	return rHash;
}

async function shortA1(aStr: string, aFirst: string): Promise<string> {
	const hashLS = await digestA1(aStr, aFirst);
	const rHash = hashLS[1];
	return rHash;
}

export { digestA1, longA1, shortA1, shortify };
