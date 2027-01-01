import { describe, expect, it } from "vitest";
import { removeThoughts } from "../../src/thoughts/removeThoughts";
import { ids, makeThought } from "../helpers/makeThought";

const first = makeThought();
const second = makeThought();
const third = makeThought();
const fourth = makeThought();
const all = [first, second, third, fourth];

describe("removeThoughts", () => {
    it("removes only the given thoughts and keeps the order", () => {
        expect(ids(removeThoughts(all, [third.id, first.id]))).toEqual([
            second.id,
            fourth.id,
        ]);
    });

    it("keeps all thoughts if no ids are given", () => {
        expect(ids(removeThoughts(all, []))).toEqual(ids(all));
    });

    it("ignores unknown ids", () => {
        expect(ids(removeThoughts(all, ["unknown"]))).toEqual(ids(all));
    });

    it("does not change the original list", () => {
        const before = [...all];
        removeThoughts(all, [first.id]);
        expect(all).toEqual(before);
    });
});
