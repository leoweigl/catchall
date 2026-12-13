import { describe, expect, it } from "vitest";
import { sortThoughtsByClosed } from "../../../src/screens/archive/sortThoughtsByClosed";
import type { ClosedThought } from "../../../src/types";
import { ids, makeThought } from "../../helpers/makeThought";

function closed(closedAt: number): ClosedThought {
    return { ...makeThought({ decision: "do" }), closedAt };
}

describe("sortThoughtsByClosed", () => {
    it("zeigt zuletzt erledigte Gedanken zuerst", () => {
        const first = closed(100);
        const last = closed(300);
        const middle = closed(200);

        const result = sortThoughtsByClosed([first, last, middle]);

        expect(ids(result)).toEqual([last.id, middle.id, first.id]);
    });

    it("verändert die Eingabe nicht", () => {
        const input = [closed(1), closed(2)];
        const copy = [...input];

        sortThoughtsByClosed(input);

        expect(input).toEqual(copy);
    });
});
