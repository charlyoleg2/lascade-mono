// index.test.ts

import { describe, it, expect } from 'vitest';
import * as dut from './index.ts';

describe('lascade-lib suit', () => {
	it('dummy', () => {
		expect(2 + 2).toBe(4);
	});
	it('abc', async () => {
		const hashStr = await dut.abc('bonjour la compagnie');
		//                    1234567890123456789012345678901234567890123456789012345678901234567890
		expect(hashStr).toBe('8c84931de4775013988a7ffd33282bfd7a52f05a85127443436a0f08fa6ad824');
	});
});
