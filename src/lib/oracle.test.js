import { test } from "node:test";
import { SorrowsOracle } from "./oracle.js";

test("it draws prophecies and returns the necessary components", (t) => {
	const oracle = new SorrowsOracle({
		prophecies: ["When the [S] arrives, the [Q] [S] watches."],
		qualifiers: ["Big", "Small"],
		subjects: ["Cat", "Mouse"],
	});

	t.assert.ok(oracle.generateProphecy());
	Array(5)
		.fill()
		.forEach(() => {
			const generated = oracle.generateProphecy();
			t.assert.ok(generated.prophecy);
			t.assert.deepEqual(generated.qualifiers.length, 1);
			t.assert.deepEqual(generated.subjects.length, 2);
		});
});

test("if fails if there are no prophecies", (t) => {
	const oracle = new SorrowsOracle({
		prophecies: [], // This being empty is the problem
		qualifiers: [],
		subjects: [],
	});

	t.assert.throws(() => oracle.generateProphecy(), {
		name: "Error",
		message: `There are no valid prophecies available`,
	});
});

test("if fails if the prophecy can't be fulfilled", (t) => {
	const oracle = new SorrowsOracle({
		prophecies: ["[S] and [S] like [S]"],
		qualifiers: [""],
		subjects: ["One", "Two"], // Would need a third to succeed
	});

	t.assert.throws(() => oracle.generateProphecy(), {
		name: "Error",
		message: `There are not enough valid components to fulfill this prophecy`,
	});
});
