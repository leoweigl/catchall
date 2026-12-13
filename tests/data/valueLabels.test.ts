import { describe, expect, it } from "vitest";
import { valueLabel } from "../../src/data/valueLabels";

describe("valueLabel", () => {
    it("liefert den Anzeigetext zu Achsen- und Entscheidungswerten", () => {
        expect(valueLabel("urgency", "now")).toBe("Now");
        expect(valueLabel("weight", "medium")).toBe("On my mind");
        expect(valueLabel("kind", "question")).toBe("Question");
        expect(valueLabel("decision", "do")).toBe("To Do");
    });
});
