// message.ts

import type { tCitoyen } from './citoyen.ts';
import type { tOneCitoyen, tAllCitoyen } from './zMessage.ts';
import { strCitoyen, strArrayCitoyen } from './stringific.ts';
import { longA1 } from './cryptic.ts';

async function genOneCitoyen(aCitoyen: tCitoyen): Promise<tOneCitoyen> {
	const strC = strCitoyen(aCitoyen);
	const hashA = await longA1(strC, 'A');
	const rOneCitoyen: tOneCitoyen = {
		card: structuredClone(aCitoyen),
		hashA: hashA,
		hashB: hashA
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
	const hashD = await longA1(strAC, 'D');
	const rAllCitoyen: tAllCitoyen = {
		data: structuredClone(arrC),
		hashD: hashD
	};
	return rAllCitoyen;
}

export { genOneCitoyen, genAllCitoyen };
