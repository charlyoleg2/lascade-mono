// zMessage.ts

import { zCitoyen } from './citoyen.ts';
import * as zz from 'zod';

const zOneCitoyen = zz.object({
	card: zCitoyen,
	hashA: zz.string(),
	hashB: zz.string()
});

type tOneCitoyen = zz.infer<typeof zOneCitoyen>;

const zAllCitoyen = zz.object({
	data: zz.array(zOneCitoyen),
	hashD: zz.string()
});

type tAllCitoyen = zz.infer<typeof zAllCitoyen>;

export type { tOneCitoyen, tAllCitoyen };
export { zOneCitoyen, zAllCitoyen };
