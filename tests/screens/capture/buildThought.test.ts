import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { uiTexts } from "../../../src/data/uiTexts";
import { buildThought } from "../../../src/screens/capture/buildThought";

describe("buildThought", () => {
    beforeEach(() => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date("2026-12-13T12:00:00Z"));
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it("wirft bei leerem oder nur aus Leerzeichen bestehendem Text", () => {
        for (const text of ["", "   \n "]) {
            expect(() => buildThought({ text })).toThrow(
                uiTexts.errors.emptyThought,
            );
        }
    });

    it("baut einen Gedanken mit id, Text und Zeitstempel", () => {
        const thought = buildThought({ text: "Steuer machen" });

        expect(thought.text).toBe("Steuer machen");
        expect(typeof thought.id).toBe("string");
        expect(thought.id.length).toBeGreaterThan(0);
        expect(thought.createdAt).toBe(Date.now());
    });

    it("vergibt für jeden Gedanken eine eigene id", () => {
        const a = buildThought({ text: "a" });
        const b = buildThought({ text: "b" });

        expect(a.id).not.toBe(b.id);
    });

    it("übernimmt die Chip-Werte aus dem Input", () => {
        const thought = buildThought({
            text: "x",
            urgency: "now",
            weight: "medium",
            kind: "worry",
        });

        expect(thought).toMatchObject({
            urgency: "now",
            weight: "medium",
            kind: "worry",
        });
    });

    it("verändert den Input nicht", () => {
        const input = { text: "x" };
        buildThought(input);

        expect(input).toEqual({ text: "x" });
    });

    it("setzt weder Entscheidung noch closedAt", () => {
        const thought = buildThought({ text: "x" });

        expect(thought.decision).toBeUndefined();
        expect(thought.closedAt).toBeUndefined();
    });
});
