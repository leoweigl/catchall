import { describe, expect, it } from "vitest";
import { nextThought } from "../../src/thoughts/nextThought";
import { makeThought } from "../helpers/makeThought";

describe("nextThought", () => {
    it("liefert undefined bei leerer Liste", () => {
        expect(nextThought([])).toBeUndefined();
    });

    it("überspringt entschiedene und abgeschlossene Gedanken", () => {
        const decided = makeThought({ decision: "do", urgency: "now" });
        const closed = makeThought({ closedAt: 5, urgency: "now" });
        const open = makeThought({ urgency: "someday" });

        expect(nextThought([decided, closed, open])).toBe(open);
    });

    it("liefert undefined, wenn alles entschieden ist", () => {
        const all = [
            makeThought({ decision: "clarify" }),
            makeThought({ decision: "release", closedAt: 1 }),
        ];

        expect(nextThought(all)).toBeUndefined();
    });

    it("liefert den Gedanken, der im Stapel zuerst kommt", () => {
        const someday = makeThought({ urgency: "someday" });
        const now = makeThought({ urgency: "now" });

        expect(nextThought([someday, now])).toBe(now);
    });

    it("verändert die Eingabe nicht", () => {
        const input = [makeThought({ urgency: "someday" }), makeThought()];
        const copy = [...input];

        nextThought(input);

        expect(input).toEqual(copy);
    });
});
