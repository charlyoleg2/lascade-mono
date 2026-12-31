// message.ts

import type { tCitoyen } from './citoyen.ts';
import type { tOneCitoyen, tAllCitoyen } from './zMessage.ts';
import { strCitoyen, strArrayCitoyen } from './stringific.ts';
import { strDigestA1, bufDigestA1, strSignature } from './cryptic.ts';
import { getKeyPair } from './localKey.ts';

async function genOneCitoyen(aCitoyen: tCitoyen): Promise<tOneCitoyen> {
	const strC = strCitoyen(aCitoyen);
	const hashA = await strDigestA1(strC, 'A');
	const keyPair = await getKeyPair();
	const bufSignature = await strSignature(strC, keyPair);
	//console.log(`dbg014: signature length: ${bufSignature.byteLength}`);
	const hashB = await bufDigestA1(bufSignature, 'B');
	const rOneCitoyen: tOneCitoyen = {
		card: structuredClone(aCitoyen),
		hashA: hashA,
		hashB: hashB
	};
	return rOneCitoyen;
}

async function genAllCitoyen(arrCitoyen: tCitoyen[]): Promise<tAllCitoyen> {
	const arrC: tOneCitoyen[] = [];
	for (const iCitoyen of arrCitoyen) {
		const oneC = await genOneCitoyen(iCitoyen);
		arrC.push(oneC);
	}
	const strAC = strArrayCitoyen(arrC);
	const hashD = await strDigestA1(strAC, 'D');
	const rAllCitoyen: tAllCitoyen = {
		data: structuredClone(arrC),
		hashD: hashD
	};
	return rAllCitoyen;
}

export { genOneCitoyen, genAllCitoyen };
