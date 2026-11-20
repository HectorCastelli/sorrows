import { getRandomIndexWithExclusions } from "./random.js";

export class SorrowsOracle {
	#data;

	/**
	 *
	 * @param {import('./loader.js').SorrowData} data The loaded data
	 */
	constructor(data) {
		this.#data = data;
	}

	get prophecyCount() {
		return this.#data.prophecies.length;
	}
	get subjectCount() {
		return this.#data.subjects.length;
	}
	get qualifierCount() {
		return this.#data.qualifiers.length;
	}

	#drawProphecy() {
		if (!this.#data.prophecies.length) {
			throw new Error(`There are no valid prophecies available`);
		}

		const drawn =
			this.#data.prophecies[getRandomIndexWithExclusions(this.prophecyCount)];

		return {
			prophecy: drawn,
			subjectCount: Array.from(drawn.matchAll(/\[S\]/gi)).length,
			qualifierCount: Array.from(drawn.matchAll(/\[Q\]/gi)).length,
		};
	}

	#drawnSubjects = [];
	#drawSubject() {
		let subjectIndex;
		try {
			subjectIndex = getRandomIndexWithExclusions(
				this.subjectCount,
				this.#drawnSubjects,
			);
		} catch (e) {
			throw new Error(
				`There are not enough valid components to fulfill this prophecy`,
				{ cause: e },
			);
		}
		this.#drawnSubjects.push(subjectIndex);
		return this.#data.subjects[subjectIndex];
	}

	#drawnQualifiers = [];
	#drawQualifier() {
		let qualifierIndex;
		try {
			qualifierIndex = getRandomIndexWithExclusions(
				this.qualifierCount,
				this.#drawnQualifiers,
			);
		} catch (e) {
			throw new Error(
				`There are not enough valid components to fulfill this prophecy`,
				{ cause: e },
			);
		}
		this.#drawnQualifiers.push(qualifierIndex);
		return this.#data.qualifiers[qualifierIndex];
	}

	#resetDrawn() {
		this.#drawnSubjects = [];
		this.#drawnQualifiers = [];
	}

	/**
	 * Draws a prophecy, then the required number of subjects and qualifiers to complete it.
	 * Once all results are drawn, the cards are shuffled back into the deck.
	 */
	generateProphecy() {
		const { prophecy, subjectCount, qualifierCount } = this.#drawProphecy();
		const result = {
			prophecy,
			subjects: Array(subjectCount)
				.fill()
				.map((_) => this.#drawSubject()),
			qualifiers: Array(qualifierCount)
				.fill()
				.map((_) => this.#drawQualifier()),
		};
		this.#resetDrawn();

		return result;
	}
}
