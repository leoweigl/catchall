import { describe, expect, it } from "vitest";
import {
    isDecision,
    isKind,
    isThoughtList,
    isUrgency,
    isWeight,
} from "../../src/lib/typeGuards";

describe("axis and decision guards", () => {
    it("accept valid values of their own axis", () => {
        expect(isUrgency("now")).toBe(true);
        expect(isWeight("heavy")).toBe(true);
        expect(isKind("idea")).toBe(true);
        expect(isDecision("release")).toBe(true);
    });

    it("reject values of another axis", () => {
        expect(isUrgency("heavy")).toBe(false);
        expect(isWeight("now")).toBe(false);
        expect(isKind("do")).toBe(false);
        expect(isDecision("idea")).toBe(false);
    });

    it("reject non-strings and empty values", () => {
        for (const value of [undefined, null, 0, "", {}, ["now"]]) {
            expect(isUrgency(value)).toBe(false);
        }
    });
});

describe("isThoughtList", () => {
    const valid = { id: "a", text: "Hello", createdAt: 1, updatedAt: 1 };

    it("accepts an empty list", () => {
        expect(isThoughtList([])).toBe(true);
    });

    it("accepts minimal and complete thoughts", () => {
        const full = {
            ...valid,
            urgency: "soon",
            weight: "light",
            kind: "question",
            decision: "do",
            closedAt: 2,
        };
        expect(isThoughtList([valid, full])).toBe(true);
    });

    it("rejects anything that is not an array", () => {
        for (const value of [undefined, null, "[]", valid, 42]) {
            expect(isThoughtList(value)).toBe(false);
        }
    });

    it("rejects entries that are not objects", () => {
        expect(isThoughtList([null])).toBe(false);
        expect(isThoughtList(["text"])).toBe(false);
    });

    it.each(["id", "text", "createdAt", "updatedAt"])(
        "rejects a missing %s",
        (key) => {
            const { [key as keyof typeof valid]: _removed, ...rest } = valid;
            expect(isThoughtList([rest])).toBe(false);
        },
    );

    it("rejects required fields of the wrong type", () => {
        expect(isThoughtList([{ ...valid, id: 1 }])).toBe(false);
        expect(isThoughtList([{ ...valid, text: null }])).toBe(false);
        expect(isThoughtList([{ ...valid, createdAt: "1" }])).toBe(false);
        expect(isThoughtList([{ ...valid, updatedAt: "1" }])).toBe(false);
    });

    it("rejects invalid chip values", () => {
        expect(isThoughtList([{ ...valid, urgency: "later" }])).toBe(false);
        expect(isThoughtList([{ ...valid, weight: "huge" }])).toBe(false);
        expect(isThoughtList([{ ...valid, kind: "todo" }])).toBe(false);
        expect(isThoughtList([{ ...valid, decision: "skip" }])).toBe(false);
    });

    it("rejects closedAt without a decision", () => {
        expect(isThoughtList([{ ...valid, closedAt: 2 }])).toBe(false);
    });

    it("rejects the whole list if one entry is invalid", () => {
        expect(isThoughtList([valid, { ...valid, id: 1 }])).toBe(false);
    });
});
