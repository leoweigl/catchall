import { describe, expect, it } from "vitest";
import { sortThoughts, sortThoughtsByClosed } from "../../src/thoughts/sorting";
import type { ClosedThought } from "../../src/types";
import { ids, makeThought } from "../helpers/makeThought";

describe("sortThoughts", () => {
    it("sorts by urgency, with unclassified thoughts second", () => {
        const now = makeThought({ urgency: "now" });
        const unclassified = makeThought();
        const soon = makeThought({ urgency: "soon" });
        const someday = makeThought({ urgency: "someday" });
        const noUrgency = makeThought({ kind: "idea" });

        const result = sortThoughts([
            noUrgency,
            someday,
            soon,
            unclassified,
            now,
        ]);

        expect(ids(result)).toEqual([
            now.id,
            unclassified.id,
            soon.id,
            someday.id,
            noUrgency.id,
        ]);
    });

    it("sorts by weight for equal urgency, without weight last", () => {
        const heavy = makeThought({ urgency: "soon", weight: "heavy" });
        const medium = makeThought({ urgency: "soon", weight: "medium" });
        const light = makeThought({ urgency: "soon", weight: "light" });
        const noWeight = makeThought({ urgency: "soon" });

        const result = sortThoughts([noWeight, light, medium, heavy]);

        expect(ids(result)).toEqual([
            heavy.id,
            medium.id,
            light.id,
            noWeight.id,
        ]);
    });

    it("breaks ties by createdAt, oldest first", () => {
        const newer = makeThought({ urgency: "now", createdAt: 300 });
        const older = makeThought({ urgency: "now", createdAt: 100 });
        const middle = makeThought({ urgency: "now", createdAt: 200 });

        const result = sortThoughts([newer, older, middle]);

        expect(ids(result)).toEqual([older.id, middle.id, newer.id]);
    });

    it("ranks urgency above weight and age", () => {
        const oldHeavySomeday = makeThought({
            urgency: "someday",
            weight: "heavy",
            createdAt: 1,
        });
        const newLightNow = makeThought({
            urgency: "now",
            weight: "light",
            createdAt: 999,
        });

        const result = sortThoughts([oldHeavySomeday, newLightNow]);

        expect(ids(result)).toEqual([newLightNow.id, oldHeavySomeday.id]);
    });

    it("does not modify the input", () => {
        const input = [
            makeThought({ urgency: "someday" }),
            makeThought({ urgency: "now" }),
        ];
        const copy = [...input];

        sortThoughts(input);

        expect(input).toEqual(copy);
    });
});

function closed(closedAt: number): ClosedThought {
    return { ...makeThought({ decision: "do" }), closedAt };
}

describe("sortThoughtsByClosed", () => {
    it("puts the most recently closed thoughts first", () => {
        const first = closed(100);
        const last = closed(300);
        const middle = closed(200);

        const result = sortThoughtsByClosed([first, last, middle]);

        expect(ids(result)).toEqual([last.id, middle.id, first.id]);
    });

    it("does not modify the input", () => {
        const input = [closed(1), closed(2)];
        const copy = [...input];

        sortThoughtsByClosed(input);

        expect(input).toEqual(copy);
    });
});
