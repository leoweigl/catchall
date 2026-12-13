import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { uiTexts } from "../../../src/data/uiTexts";
import { buildThought } from "../../../src/screens/capture/buildThought";

function formData(entries: Record<string, string>): FormData {
    const data = new FormData();
    for (const [key, value] of Object.entries(entries)) {
        data.set(key, value);
    }
    return data;
}

describe("buildThought", () => {
    beforeEach(() => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date("2026-12-13T12:00:00Z"));
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it("wirft bei fehlendem, leerem oder nur aus Leerzeichen bestehendem Text", () => {
        for (const data of [
            formData({}),
            formData({ thought: "" }),
            formData({ thought: "   \n " }),
        ]) {
            expect(() => buildThought(data)).toThrow(
                uiTexts.errors.emptyThought,
            );
        }
    });

    it("baut einen Gedanken mit id, Text und Zeitstempel", () => {
        const thought = buildThought(formData({ thought: "Steuer machen" }));

        expect(thought.text).toBe("Steuer machen");
        expect(typeof thought.id).toBe("string");
        expect(thought.id.length).toBeGreaterThan(0);
        expect(thought.createdAt).toBe(Date.now());
    });

    it("vergibt für jeden Gedanken eine eigene id", () => {
        const a = buildThought(formData({ thought: "a" }));
        const b = buildThought(formData({ thought: "b" }));

        expect(a.id).not.toBe(b.id);
    });

    it("übernimmt gültige Chip-Werte", () => {
        const thought = buildThought(
            formData({
                thought: "x",
                urgency: "now",
                weight: "medium",
                kind: "worry",
            }),
        );

        expect(thought).toMatchObject({
            urgency: "now",
            weight: "medium",
            kind: "worry",
        });
    });

    it("ignoriert fehlende und ungültige Chip-Werte", () => {
        const thought = buildThought(
            formData({ thought: "x", urgency: "heavy", kind: "todo" }),
        );

        expect(thought.urgency).toBeUndefined();
        expect(thought.weight).toBeUndefined();
        expect(thought.kind).toBeUndefined();
    });

    it("setzt weder Entscheidung noch closedAt", () => {
        const thought = buildThought(formData({ thought: "x" }));

        expect(thought.decision).toBeUndefined();
        expect(thought.closedAt).toBeUndefined();
    });
});
