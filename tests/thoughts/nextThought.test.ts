import { describe, expect, it } from "vitest";
import { nextThought } from "../../src/thoughts/nextThought";
import { makeThought } from "../helpers/makeThought";

describe("nextThought", () => {
    it("returns undefined for an empty list", () => {
        expect(nextThought([])).toBeUndefined();
    });

    it("skips decided and closed thoughts", () => {
        const decided = makeThought({ decision: "do", urgency: "now" });
        const closed = makeThought({ closedAt: 5, urgency: "now" });
        const open = makeThought({ urgency: "someday" });

        expect(nextThought([decided, closed, open])).toBe(open);
    });

    it("returns undefined if everything is decided", () => {
        const all = [
            makeThought({ decision: "clarify" }),
            makeThought({ decision: "release", closedAt: 1 }),
        ];

        expect(nextThought(all)).toBeUndefined();
    });

    it("returns the thought that comes first in the stack", () => {
        const someday = makeThought({ urgency: "someday" });
        const now = makeThought({ urgency: "now" });

        expect(nextThought([someday, now])).toBe(now);
    });

    it("does not modify the input", () => {
        const input = [makeThought({ urgency: "someday" }), makeThought()];
        const copy = [...input];

        nextThought(input);

        expect(input).toEqual(copy);
    });
});
