import { describe, expect, it } from "vitest";
import { mergeThoughts } from "../../src/thoughts/mergeThoughts";
import { ids, makeThought } from "../helpers/makeThought";

describe("mergeThoughts", () => {
    const older = makeThought({ id: "a", text: "Older", updatedAt: 1000 });
    const newer = makeThought({ id: "a", text: "Newer", updatedAt: 2000 });

    it("keeps thoughts that exist on only one side", () => {
        const current = [makeThought({ id: "a" })];
        const imported = [makeThought({ id: "b" })];

        expect(ids(mergeThoughts(current, imported))).toEqual(["a", "b"]);
    });

    it("takes the imported thought if it is newer", () => {
        expect(mergeThoughts([older], [newer])).toEqual([newer]);
    });

    it("keeps the current thought if it is newer", () => {
        expect(mergeThoughts([newer], [older])).toEqual([newer]);
    });

    it("keeps the current thought if both are equally old", () => {
        const imported = { ...older, text: "Imported" };

        expect(mergeThoughts([older], [imported])).toEqual([older]);
    });

    it("keeps the order of the current thoughts and appends new ones", () => {
        const current = [older, makeThought({ id: "b" })];
        const imported = [makeThought({ id: "c" }), newer];

        expect(ids(mergeThoughts(current, imported))).toEqual(["a", "b", "c"]);
    });

    it("changes nothing if the same file is imported twice", () => {
        const imported = [newer, makeThought({ id: "b" })];
        const once = mergeThoughts([older], imported);

        expect(mergeThoughts(once, imported)).toEqual(once);
    });

    it("works with empty lists", () => {
        expect(mergeThoughts([], [older])).toEqual([older]);
        expect(mergeThoughts([older], [])).toEqual([older]);
        expect(mergeThoughts([], [])).toEqual([]);
    });

    it("does not change the input arrays", () => {
        const current = [older];
        const imported = [newer, makeThought({ id: "b" })];
        const currentBefore = structuredClone(current);
        const importedBefore = structuredClone(imported);

        mergeThoughts(current, imported);

        expect(current).toEqual(currentBefore);
        expect(imported).toEqual(importedBefore);
    });
});
