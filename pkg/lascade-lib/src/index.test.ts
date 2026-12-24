// index.test.ts

import { describe, it, expect } from 'vitest';
import * as dut from './index.ts';

describe('lascade-lib suit', () => {
	it('dummy', () => {
		expect(2 + 2).toBe(4);
	});
	it('digestA1', async () => {
		const hashStr = await dut.digestA1('bonjour la compagnie', '');
		//                       123456789_123456789_123456789_123456789_123456789_123456789_1234567890
		expect(hashStr[0]).toBe('O0N2O7C9W8L9I0B9P2N8M7Z3F1E0E3Z3M2I2Y0J0N3B8L6G7G7K6B5A8Z0K6V6D6');
		expect(hashStr[1]).toBe('O0N2O7C9W8');
		//expect(hashStr[0]).toBe('8c84931de4775013988a7ffd33282bfd7a52f05a85127443436a0f08fa6ad824');
		//expect(hashStr[1]).toBe('8c84931de4');
	});
	it('digestA1-A', async () => {
		const hashLong = await dut.longA1('bonjour la compagnie', 'A');
		const hashShort = await dut.shortA1('bonjour la compagnie', 'A');
		//                       123456789_123456789_123456789_123456789_123456789_123456789_1234567890
		expect(hashLong).toBe('AA5K5C5R1D8U4P3C0T5W5I4X9T1Z1O1R9T4S3E9G3M5D0S4M2P2P4C0P0I9Q4C8I1K');
		expect(hashShort).toBe('A5K5C5R1D8');
		//expect(hashStr[0]).toBe('8c84931de4775013988a7ffd33282bfd7a52f05a85127443436a0f08fa6ad824');
		//expect(hashStr[1]).toBe('8c84931de4');
	});
});
