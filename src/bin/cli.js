#!/usr/bin/env node
import { fileURLToPath } from "node:url";
import { DEFAULT_LOCALE, loadDataForLocale } from "../lib/loader.js";
import { SorrowsOracle } from "../lib/oracle.js";

export class CLI {
	#data;
	#oracle;

	/**
	 *
	 * @param {string} locale The locale to be used by the CLI
	 * @param {object} constructorOptions Arguments for dependency injection and facilitate testing
	 * @param {typeof loadDataForLocale} constructorOptions.dataLoader A function that receives a locale string and returns sorrow data
	 * @param {typeof SorrowsOracle} constructorOptions.oracle The oracle generator class
	 */
	constructor(
		locale = DEFAULT_LOCALE,
		// Arguments used for dependency injection, defaults empty to use defaults
		{ dataLoader = loadDataForLocale, oracle } = {},
	) {
		this.#data = dataLoader(locale);
		this.#oracle = oracle ?? new SorrowsOracle(this.#data);
	}

	getProphecy() {
		const { prophecy, subjects, qualifiers } = this.#oracle.generateProphecy();

		return subjects.reduce(
			(r, subject) => r.replace("[S]", subject), // Fill in subjects
			qualifiers.reduce(
				(r, qualifier) => r.replace("[Q]", qualifier),
				prophecy, // Initialize with prophecy
			),
		);
	}
}

export function parseArguments(argv = process.argv.slice(2)) {
	const localeIndex = argv.indexOf("--locale");
	const locale = localeIndex !== -1 ? argv.at(localeIndex + 1) : undefined;

	const countIndex = argv.indexOf("--count");
	let count = 1;
	if (countIndex !== -1 && argv.at(countIndex + 1)) {
		count = Number.parseInt(argv.at(countIndex + 1), 10);
	}
	return {
		locale,
		count,
	};
}

// if executed and not imported, run the CLI and parse args
if (process.argv?.at(1) === fileURLToPath(import.meta.url)) {
	const { locale, count } = parseArguments();

	const cli = new CLI(locale);

	Array(count)
		.fill()
		.forEach(() => {
			console.log(cli.getProphecy());
		});
}
