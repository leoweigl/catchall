import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { uiTexts } from "../../../src/data/uiTexts";
import { readFormData } from "../../../src/screens/capture/readFormData";

function formData(entries: Record<string, string | Blob>): FormData {
    const data = new FormData();
    for (const [key, value] of Object.entries(entries)) {
        data.set(key, value);
    }
    return data;
}

describe("readFormData", () => {
    beforeEach(() => {
        // readFormData loggt bei Code-Fehlern; im Test nicht in die Ausgabe schreiben
        vi.spyOn(console, "error").mockImplementation(() => {});
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("wirft und loggt, wenn das Feld 'thought' fehlt", () => {
        expect(() => readFormData(formData({}))).toThrow(
            uiTexts.errors.formUnreadable,
        );
        expect(console.error).toHaveBeenCalledOnce();
    });

    it("wirft, wenn 'thought' kein String ist", () => {
        const data = formData({ thought: new Blob(["x"]) });

        expect(() => readFormData(data)).toThrow(uiTexts.errors.formUnreadable);
    });

    it("gibt leeren Text unverändert weiter (Prüfung macht buildThought)", () => {
        expect(readFormData(formData({ thought: "" })).text).toBe("");
    });

    it("übernimmt den Text", () => {
        expect(readFormData(formData({ thought: "Steuer machen" })).text).toBe(
            "Steuer machen",
        );
    });

    it("übernimmt gültige Chip-Werte", () => {
        const input = readFormData(
            formData({
                thought: "x",
                urgency: "now",
                weight: "medium",
                kind: "worry",
            }),
        );

        expect(input).toMatchObject({
            urgency: "now",
            weight: "medium",
            kind: "worry",
        });
    });

    it("ignoriert fehlende und ungültige Chip-Werte", () => {
        const input = readFormData(
            formData({ thought: "x", urgency: "heavy", kind: "todo" }),
        );

        expect(input.urgency).toBeUndefined();
        expect(input.weight).toBeUndefined();
        expect(input.kind).toBeUndefined();
    });
});
