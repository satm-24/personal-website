import test from 'node:test';
import assert from 'node:assert/strict';
import { describe } from './weather.ts';

test('every WMO code Open-Meteo sends maps to the right effect', () => {
	const kinds = {
		clear: [0, 1],
		cloudy: [2, 3],
		fog: [45, 48],
		rain: [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82],
		snow: [71, 73, 75, 77, 85, 86],
		storm: [95, 96, 99]
	};
	for (const [kind, codes] of Object.entries(kinds))
		for (const code of codes) assert.equal(describe(code).kind, kind, `code ${code}`);
});
