import { test } from "node:test";
import { getRandomIndexWithExclusions } from "./random.js";

test("it respects exclusions", (t) => {
	t.assert.ok(getRandomIndexWithExclusions(10) >= 0); // Anything is valid
	t.assert.equal(getRandomIndexWithExclusions(3, [0, 1, 2]), 3); // Only a single option is valid

	new Array(10) // Given multiple attempts
		.map((_, i) => i)
		.forEach((_i) => {
            // Then exclusions are always respected
			t.assert.notEqual(getRandomIndexWithExclusions(10, [0]), 0);
			t.assert.notEqual(getRandomIndexWithExclusions(10, [5]), 5);
		});
});

test("it fails if a valid number is impossible", (t) => {
	t.assert.throws(() => getRandomIndexWithExclusions(1, [0, 1]), {
		name: "Error",
		message:
			"Could not pick a valid random number within a reasonable amount of tries",
	});
});
