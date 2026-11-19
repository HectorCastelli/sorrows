const { floor, ceil, random } = Math;

const MAXIMUM_ATTEMPTS = 10;

/**
 * Return a random integer between a maximum and minimum values.
 *
 * The minimum values is inclusive and the maximum is exclusive.
 *
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/random#getting_a_random_integer_between_two_values|MDN} for the original source of this function
 *
 * @param {number} min
 * @param {number} max
 * @returns {number} An integer that respects `min <= result < max`
 */
function getRandomInt(min, max) {
	const minCeiled = ceil(min);
	const maxFloored = floor(max);
	return floor(random() * (maxFloored - minCeiled) + minCeiled); // The maximum is exclusive and the minimum is inclusive
}

/**
 * Return a single random index between 0 and `maximum`, respecting a list of exclusions.
 *
 * @param {number} maximum The largest index available to be drawn.
 * @param {Array<number>} exclusions A list of excluded indices. These are guaranteed to never be returned. It defaults to an empty list, meaning nothing is excluded.
 * @returns {number} A number between 0 and `maximum` (0<=result<=maximum)
 */
export function getRandomIndexWithExclusions(maximum, exclusions = []) {
	let drawn;
	let attempts = 0;

	do {
		drawn = getRandomInt(0, maximum + 1);

		attempts++;
		if (attempts > MAXIMUM_ATTEMPTS) {
			throw new Error(
				`Could not pick a valid random number within a reasonable amount of tries`,
			);
		}
	} while (exclusions.includes(drawn));

	return drawn;
}
