import { describe, expect, it } from "vitest";
import { isThoughtList } from "../../src/lib/typeGuards";
import { addUpdatedAt } from "../../src/thoughts/addUpdatedAt";

describe("addUpdatedAt", () => {
    const old = { id: "a", text: "Old", createdAt: 1 };
    const current = { id: "b", text: "New", createdAt: 1, updatedAt: 2 };

    it("fills in a missing updatedAt with the value of createdAt", () => {
        expect(addUpdatedAt([old])).toEqual([{ ...old, updatedAt: 1 }]);
    });

    it("keeps an existing updatedAt", () => {
        expect(addUpdatedAt([current])).toEqual([current]);
    });

    it("turns old and new thoughts into a valid list", () => {
        expect(isThoughtList(addUpdatedAt([old, current]))).toBe(true);
    });

    it("returns an empty list for an empty list", () => {
        expect(addUpdatedAt([])).toEqual([]);
    });

    it("returns non-array values unchanged", () => {
        for (const value of [null, 42, "[]", old]) {
            expect(addUpdatedAt(value)).toBe(value);
        }
    });

    it("leaves invalid entries unchanged", () => {
        const invalid = [null, "text", 42, { id: "c" }];

        expect(addUpdatedAt(invalid)).toEqual(invalid);
    });

    it("does not modify the input", () => {
        const input = [{ ...old }];
        addUpdatedAt(input);

        expect(input).toEqual([old]);
    });
});
