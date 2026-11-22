import { mock, test } from "node:test";
import { DEFAULT_LOCALE } from "../lib/loader.js";
import { CLI, parseArguments } from "./cli.js";

test("it parses arguments correctly", (t) => {
	t.assert.deepEqual(parseArguments([]), { locale: undefined, count: 1 });
	t.assert.deepEqual(parseArguments(["--locale"]), {
		locale: undefined,
		count: 1,
	});
	t.assert.deepEqual(parseArguments(["--locale", "abc"]), {
		locale: "abc",
		count: 1,
	});
	t.assert.deepEqual(parseArguments(["--count"]), {
		locale: undefined,
		count: 1,
	});
	t.assert.deepEqual(parseArguments(["--count", "3"]), {
		locale: undefined,
		count: 3,
	});
	t.assert.deepEqual(parseArguments(["--locale", "abc", "--count", "3"]), {
		locale: "abc",
		count: 3,
	});
});

test("it ignores irrelevant arguments", (t) => {
	t.assert.deepEqual(parseArguments(["--invalid", "--test"]), {
		locale: undefined,
		count: 1,
	});
});

test("it handles locales correctly", () => {
	test("it defaults to the correct locale", (t) => {
		const mockLoader = mock.fn(() => {});
		t.assert.doesNotThrow(() => {
			new CLI(undefined, { dataLoader: mockLoader });
		});

		t.assert.equal(mockLoader.mock.callCount(), 1);
		t.assert.deepEqual(mockLoader.mock.calls[0].arguments, [DEFAULT_LOCALE]);
	});

	test("it forwards the provided locale to the loader", (t) => {
		const mockLoader = mock.fn(() => {});
		t.assert.doesNotThrow(() => {
			new CLI("test", { dataLoader: mockLoader });
		});

		t.assert.equal(mockLoader.mock.callCount(), 1);
		t.assert.deepEqual(mockLoader.mock.calls[0].arguments, ["test"]);
	});
});

test("it emits prophecies with replaced placeholders", (t) => {
	const mockOracle = {
		generateProphecy: () => ({
			prophecy: "First [S], then the [Q] [S].",
			subjects: ["A", "B"],
			qualifiers: ["following"],
		}),
	};
	const mockLoader = mock.fn(() => {});

	const cli = new CLI("", { dataLoader: mockLoader, oracle: mockOracle });

	const generated = cli.getProphecy();
	t.assert.deepEqual(generated, `First A, then the following B.`);
});
