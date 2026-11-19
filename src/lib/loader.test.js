import { test } from "node:test";
import { LOCALE_FILES, loadDataForLocale } from "./loader.js";

test("it can load a valid locale", (t) => {
	let result;
	t.assert.doesNotThrow(() => {
		result = loadDataForLocale();
	});
	LOCALE_FILES.forEach((f) => {
		t.assert.ok(result[f]);
	});
});

test("it fails with invalid locales", (t) => {
	t.assert.throws(() => loadDataForLocale("does-not-exist"), {
		name: "Error",
		message: `The locale 'does-not-exist' was not found`,
	});
});
