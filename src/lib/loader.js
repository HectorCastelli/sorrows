import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { load } from "js-yaml";

export const DEFAULT_LOCALE = "en";
export const LOCALES_DIR = resolve(import.meta.dirname, "../data/locales");
export const LOCALE_FILES = ["prophecies", "qualifiers", "subjects"];

/**
 * The loaded data for generating Sorrows for a given locale
 * @typedef {object} SorrowData
 * @property {Array<string>} prophecies A list of prophecies.
 * @property {Array<string>} qualifiers A list of qualifiers.
 * @property {Array<string>} subjects A list of subjects.
 */

/**
 * Finds, parses and prepares all the data for a given locale
 *
 * @param {string} locale The ISO 639-1 locale to be loaded
 * @returns {SorrowData} All the {@link SorrowData|loaded data} for the given locale
 */
export function loadDataForLocale(locale = DEFAULT_LOCALE) {
	const localeDirectory = resolve(LOCALES_DIR, locale);
	if (!existsSync(localeDirectory)) {
		throw new Error(`The locale '${locale}' was not found`);
	}

	const result = {};

	for (const file of LOCALE_FILES) {
		const filePath = resolve(localeDirectory, `${file}.yaml`);
		if (!existsSync(filePath)) {
			throw new Error(
				`The file '${file}' for locale '${locale}' was not found`,
			);
		}
		const fileContents = readFileSync(filePath);
		try {
			const fileData = load(fileContents);
			result[file] = fileData;
		} catch (e) {
			throw new Error(`Unable to parse '${file}' for locale '${locale}'`, {
				cause: e,
			});
		}
	}

	return result;
}
