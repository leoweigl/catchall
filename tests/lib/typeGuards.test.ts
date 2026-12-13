import { describe, expect, it } from "vitest";
import {
    isDecision,
    isKind,
    isThoughtList,
    isUrgency,
    isWeight,
} from "../../src/lib/typeGuards";

describe("Achsen-Guards", () => {
    it("akzeptieren gültige Werte ihrer Achse", () => {
        expect(isUrgency("now")).toBe(true);
        expect(isWeight("heavy")).toBe(true);
        expect(isKind("idea")).toBe(true);
        expect(isDecision("release")).toBe(true);
    });

    it("lehnen Werte einer anderen Achse ab", () => {
        expect(isUrgency("heavy")).toBe(false);
        expect(isWeight("now")).toBe(false);
        expect(isKind("do")).toBe(false);
        expect(isDecision("idea")).toBe(false);
    });

    it("lehnen Nicht-Strings und Leerwerte ab", () => {
        for (const value of [undefined, null, 0, "", {}, ["now"]]) {
            expect(isUrgency(value)).toBe(false);
        }
    });
});

describe("isThoughtList", () => {
    const valid = { id: "a", text: "Hallo", createdAt: 1 };

    it("akzeptiert eine leere Liste", () => {
        expect(isThoughtList([])).toBe(true);
    });

    it("akzeptiert minimale und vollständige Gedanken", () => {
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

    it("lehnt alles ab, was kein Array ist", () => {
        for (const value of [undefined, null, "[]", valid, 42]) {
            expect(isThoughtList(value)).toBe(false);
        }
    });

    it("lehnt Einträge ab, die keine Objekte sind", () => {
        expect(isThoughtList([null])).toBe(false);
        expect(isThoughtList(["text"])).toBe(false);
    });

    it.each(["id", "text", "createdAt"])("lehnt fehlendes %s ab", (key) => {
        const { [key as keyof typeof valid]: _removed, ...rest } = valid;
        expect(isThoughtList([rest])).toBe(false);
    });

    it("lehnt falsch typisierte Pflichtfelder ab", () => {
        expect(isThoughtList([{ ...valid, id: 1 }])).toBe(false);
        expect(isThoughtList([{ ...valid, text: null }])).toBe(false);
        expect(isThoughtList([{ ...valid, createdAt: "1" }])).toBe(false);
    });

    it("lehnt ungültige Chip-Werte ab", () => {
        expect(isThoughtList([{ ...valid, urgency: "later" }])).toBe(false);
        expect(isThoughtList([{ ...valid, weight: "huge" }])).toBe(false);
        expect(isThoughtList([{ ...valid, kind: "todo" }])).toBe(false);
        expect(isThoughtList([{ ...valid, decision: "skip" }])).toBe(false);
    });

    it("lehnt closedAt ohne decision ab", () => {
        expect(isThoughtList([{ ...valid, closedAt: 2 }])).toBe(false);
    });

    it("lehnt die ganze Liste ab, wenn ein Eintrag ungültig ist", () => {
        expect(isThoughtList([valid, { ...valid, id: 1 }])).toBe(false);
    });
});
