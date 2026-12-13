import { describe, expect, it } from "vitest";
import { filterByDecision } from "../../src/lib/filterByDecision";
import { filterClosedThoughts } from "../../src/lib/filterClosedThoughts";
import { filterUnclosedThoughts } from "../../src/lib/filterUnclosedThoughts";
import { filterUndecidedThoughts } from "../../src/lib/filterUndecidedThoughts";
import { ids, makeThought } from "../helpers/makeThought";

const open = makeThought();
const toDo = makeThought({ decision: "do" });
const clarify = makeThought({ decision: "clarify" });
const done = makeThought({ decision: "do", closedAt: 5 });
const released = makeThought({ decision: "release", closedAt: 6 });
const all = [open, toDo, clarify, done, released];

describe("filterByDecision", () => {
    it("liefert nur Gedanken mit der gesuchten Entscheidung", () => {
        expect(ids(filterByDecision(all, "do"))).toEqual([toDo.id, done.id]);
        expect(ids(filterByDecision(all, "discuss"))).toEqual([]);
    });
});

describe("filterClosedThoughts", () => {
    it("liefert nur Gedanken mit closedAt", () => {
        expect(ids(filterClosedThoughts(all))).toEqual([done.id, released.id]);
    });
});

describe("filterUnclosedThoughts", () => {
    it("liefert nur Gedanken ohne closedAt", () => {
        expect(ids(filterUnclosedThoughts(all))).toEqual([
            open.id,
            toDo.id,
            clarify.id,
        ]);
    });
});

describe("filterUndecidedThoughts", () => {
    it("liefert nur Gedanken ohne Entscheidung", () => {
        expect(ids(filterUndecidedThoughts(all))).toEqual([open.id]);
    });
});

describe("alle Filter", () => {
    const filters = [
        (t: typeof all) => filterByDecision(t, "do"),
        filterClosedThoughts,
        filterUnclosedThoughts,
        filterUndecidedThoughts,
    ];

    it("kommen mit einer leeren Liste klar", () => {
        for (const filter of filters) {
            expect(filter([])).toEqual([]);
        }
    });

    it("verändern die Eingabe nicht", () => {
        const input = [...all];
        for (const filter of filters) {
            filter(input);
        }
        expect(input).toEqual(all);
    });
});
