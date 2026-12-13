import { describe, expect, it } from "vitest";
import { uiTexts } from "../../src/data/uiTexts";
import { toErrorMessage } from "../../src/lib/toErrorMessage";

describe("toErrorMessage", () => {
    it("liefert die Nachricht eines Error-Objekts", () => {
        expect(toErrorMessage(new Error("kaputt"))).toBe("kaputt");
        expect(toErrorMessage(new TypeError("falscher Typ"))).toBe(
            "falscher Typ",
        );
    });

    it("liefert für alles andere die generische Meldung", () => {
        for (const value of ["text", 42, null, undefined, { message: "x" }]) {
            expect(toErrorMessage(value)).toBe(uiTexts.errors.generic);
        }
    });
});
