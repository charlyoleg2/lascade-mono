// stringific.ts

import type { tCitoyen } from './citoyen.ts';
import type { tOneCitoyen } from './zMessage.ts';

function strCitoyen(aCitoyen: tCitoyen): string {
	const rStr = JSON.stringify(aCitoyen, null, 2);
	return rStr;
}

function strArrayCitoyen(arrCitoyen: tOneCitoyen[]): string {
	const rStr = JSON.stringify(arrCitoyen, null, 2);
	return rStr;
}

export { strCitoyen, strArrayCitoyen };
