import { describe, expect, it } from "vitest";
import {
    filterByDecision,
    filterClosedThoughts,
    filterUnclosedThoughts,
    filterUndecidedThoughts,
} from "../../src/thoughts/filters";
import { ids, makeThought } from "../helpers/makeThought";

const open = makeThought();
const toDo = makeThought({ decision: "do" });
const clarify = makeThought({ decision: "clarify" });
const done = makeThought({ decision: "do", closedAt: 5 });
const released = makeThought({ decision: "release", closedAt: 6 });
const all = [open, toDo, clarify, done, released];

describe("filterByDecision", () => {
    it("returns only thoughts with the given decision", () => {
        expect(ids(filterByDecision(all, "do"))).toEqual([toDo.id, done.id]);
        expect(ids(filterByDecision(all, "discuss"))).toEqual([]);
    });
});

describe("filterClosedThoughts", () => {
    it("returns only thoughts with closedAt", () => {
        expect(ids(filterClosedThoughts(all))).toEqual([done.id, released.id]);
    });
});

describe("filterUnclosedThoughts", () => {
    it("returns only thoughts without closedAt", () => {
        expect(ids(filterUnclosedThoughts(all))).toEqual([
            open.id,
            toDo.id,
            clarify.id,
        ]);
    });
});

describe("filterUndecidedThoughts", () => {
    it("returns only thoughts without a decision", () => {
        expect(ids(filterUndecidedThoughts(all))).toEqual([open.id]);
    });
});

describe("all filters", () => {
    const filters = [
        (t: typeof all) => filterByDecision(t, "do"),
        filterClosedThoughts,
        filterUnclosedThoughts,
        filterUndecidedThoughts,
    ];

    it("handle an empty list", () => {
        for (const filter of filters) {
            expect(filter([])).toEqual([]);
        }
    });

    it("do not modify the input", () => {
        const input = [...all];
        for (const filter of filters) {
            filter(input);
        }
        expect(input).toEqual(all);
    });
});
