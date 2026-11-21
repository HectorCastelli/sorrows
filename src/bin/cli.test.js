import { mock, test } from "node:test";
import { CLI, parseArguments } from "./cli.js";

test("it parses arguments correctly", (t) => {
	t.assert.deepEqual(parseArguments([]), { locale: undefined });
	t.assert.deepEqual(parseArguments(["--locale"]), { locale: undefined });
	t.assert.deepEqual(parseArguments(["--locale", "en"]), { locale: "en" });
});

test("it ignores irrelevant arguments", (t) => {
	t.assert.deepEqual(parseArguments(["--invalid", "--test"]), {
		locale: undefined,
	});
});

test("it handles locales correctly", () => {
	test('it defaults to the "en" locale', (t) => {
		const mockLoader = mock.fn(() => {});
		t.assert.doesNotThrow(() => {
			new CLI(undefined, { dataLoader: mockLoader });
		});

		t.assert.equal(mockLoader.mock.callCount(), 1);
		t.assert.deepEqual(mockLoader.mock.calls[0].arguments, ["en"]); // Default to "en"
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
