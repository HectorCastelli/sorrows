import { readdirSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";
import { DEFAULT_LOCALE, loadDataForLocale } from "../../lib/loader.js";

const defaultData = loadDataForLocale(DEFAULT_LOCALE);

test("the default locale is correct", () => {
	test("there are 52 unique prophecies", (t) => {
		t.assert.deepEqual(
			defaultData.prophecies.length,
			new Set(defaultData.prophecies).size,
		);
		t.assert.deepEqual(defaultData.prophecies.length, 52);
	});

	test("there are 104 unique subjects", (t) => {
		t.assert.deepEqual(
			defaultData.subjects.length,
			new Set(defaultData.subjects).size,
		);
		t.assert.deepEqual(defaultData.subjects.length, 104);
	});

	test("there are 104 unique qualifiers", (t) => {
		t.assert.deepEqual(
			defaultData.subjects.length,
			new Set(defaultData.subjects).size,
		);
		t.assert.deepEqual(defaultData.qualifiers.length, 104);
	});

	test("all prophecies have at least 1 placeholder", (t) => {
		for (const prophecy of defaultData.prophecies) {
			t.assert.ok(Array.from(prophecy.matchAll(/\[(S|Q)\]/gi)).length > 0);
		}
	});
});

test("all locales are fully translated", (_t) => {
	const locales = readdirSync(resolve(import.meta.dirname), {
		withFileTypes: true,
	}).filter((l) => l.isDirectory() && l.name !== DEFAULT_LOCALE);

	for (const locale of locales) {
		test(locale, () => {
			const localeData = loadDataForLocale(locale);
			test("has the correct number of entries", (tt) => {
				tt.assert.deepEqual(
					localeData.prophecies.length,
					defaultData.prophecies.length,
				);
				tt.assert.deepEqual(
					localeData.subjects.length,
					defaultData.subjects.length,
				);
				tt.assert.deepEqual(
					localeData.qualifiers.length,
					defaultData.qualifiers.length,
				);
			});
			test("has the same number of placeholders for each prophecy", (tt) => {
				defaultData.prophecies.forEach((prophecy, index) => {
					const expectedCounts = {
						subject: prophecy.matchAll(/\[S\]/gi),
						qualifier: prophecy.matchAll(/\[Q\]/gi),
					};
					const localizedProphecy = localeData.prophecies.at(index);
					tt.assert.ok(localizedProphecy);
					const actualCounts = {
						subject: localizedProphecy.matchAll(/\[S\]/gi),
						qualifier: localizedProphecy.matchAll(/\[Q\]/gi),
					};

					tt.assert.deepEqual(actualCounts, expectedCounts);
				});
			});
		});
	}
});
