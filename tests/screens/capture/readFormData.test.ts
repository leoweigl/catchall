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
        // readFormData logs programming errors; keep them out of the test output
        vi.spyOn(console, "error").mockImplementation(() => {});
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("throws and logs if the 'thought' field is missing", () => {
        expect(() => readFormData(formData({}))).toThrow(
            uiTexts.errors.formUnreadable,
        );
        expect(console.error).toHaveBeenCalledOnce();
    });

    it("throws if 'thought' is not a string", () => {
        const data = formData({ thought: new Blob(["x"]) });

        expect(() => readFormData(data)).toThrow(uiTexts.errors.formUnreadable);
    });

    it("passes empty text through unchanged (buildThought validates it)", () => {
        expect(readFormData(formData({ thought: "" })).text).toBe("");
    });

    it("keeps the text", () => {
        expect(readFormData(formData({ thought: "Do taxes" })).text).toBe(
            "Do taxes",
        );
    });

    it("keeps valid chip values", () => {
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

    it("ignores missing and invalid chip values", () => {
        const input = readFormData(
            formData({ thought: "x", urgency: "heavy", kind: "todo" }),
        );

        expect(input.urgency).toBeUndefined();
        expect(input.weight).toBeUndefined();
        expect(input.kind).toBeUndefined();
    });
});
