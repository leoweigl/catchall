import { describe, expect, it } from "vitest";
import { uiTexts } from "../../src/data/uiTexts";
import { toErrorMessage } from "../../src/lib/toErrorMessage";

describe("toErrorMessage", () => {
    it("returns the message of an Error object", () => {
        expect(toErrorMessage(new Error("broken"))).toBe("broken");
        expect(toErrorMessage(new TypeError("wrong type"))).toBe("wrong type");
    });

    it("returns the generic message for anything else", () => {
        for (const value of ["text", 42, null, undefined, { message: "x" }]) {
            expect(toErrorMessage(value)).toBe(uiTexts.errors.generic);
        }
    });
});
