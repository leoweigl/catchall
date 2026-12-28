import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { uiTexts } from "../../src/data/uiTexts";
import { buildThought } from "../../src/thoughts/buildThought";

describe("buildThought", () => {
    beforeEach(() => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date("2026-12-13T12:00:00Z"));
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it("throws for empty or whitespace-only text", () => {
        for (const text of ["", "   \n "]) {
            expect(() => buildThought({ text })).toThrow(
                uiTexts.errors.emptyThought,
            );
        }
    });

    it("builds a thought with id, text and timestamps", () => {
        const thought = buildThought({ text: "Do taxes" });

        expect(thought.text).toBe("Do taxes");
        expect(typeof thought.id).toBe("string");
        expect(thought.id.length).toBeGreaterThan(0);
        expect(thought.createdAt).toBe(Date.now());
        expect(thought.updatedAt).toBe(Date.now());
    });

    it("gives every thought its own id", () => {
        const a = buildThought({ text: "a" });
        const b = buildThought({ text: "b" });

        expect(a.id).not.toBe(b.id);
    });

    it("keeps the chip values from the input", () => {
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

    it("does not modify the input", () => {
        const input = { text: "x" };
        buildThought(input);

        expect(input).toEqual({ text: "x" });
    });

    it("sets neither a decision nor closedAt", () => {
        const thought = buildThought({ text: "x" });

        expect(thought.decision).toBeUndefined();
        expect(thought.closedAt).toBeUndefined();
    });
});
