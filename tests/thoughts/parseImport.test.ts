import { describe, expect, it } from "vitest";
import { uiTexts } from "../../src/data/uiTexts";
import { buildExport } from "../../src/thoughts/buildExport";
import { parseImport } from "../../src/thoughts/parseImport";
import { makeThought } from "../helpers/makeThought";

const { invalidImportData, invalidVersion } = uiTexts.errors;

function exportText(overrides: Record<string, unknown> = {}): string {
    return JSON.stringify({
        ...buildExport(1000, [makeThought()]),
        ...overrides,
    });
}

describe("parseImport", () => {
    it("returns the thoughts of an exported file", () => {
        const thoughts = [
            makeThought({ urgency: undefined }),
            makeThought({ decision: "release", closedAt: 2000 }),
        ];
        const text = JSON.stringify(buildExport(1000, thoughts));

        expect(parseImport(text)).toEqual(thoughts);
    });

    it("accepts an export without thoughts", () => {
        expect(parseImport(exportText({ thoughts: [] }))).toEqual([]);
    });

    it.each(["", "hello", '{"app": "catchall"'])(
        "rejects text that is not valid JSON: '%s'",
        (text) => {
            expect(() => parseImport(text)).toThrow(invalidImportData);
        },
    );

    it.each(["null", "42", "[]", "{}"])(
        "rejects JSON that is not an export: %s",
        (text) => {
            expect(() => parseImport(text)).toThrow(invalidImportData);
        },
    );

    it("rejects a file from another app", () => {
        const text = exportText({ app: "other" });

        expect(() => parseImport(text)).toThrow(invalidImportData);
    });

    // JSON.stringify drops keys whose value is undefined
    it.each(["app", "version", "thoughts"])(
        "rejects a file without '%s'",
        (key) => {
            const text = exportText({ [key]: undefined });

            expect(() => parseImport(text)).toThrow(invalidImportData);
        },
    );

    it("reports a newer version even if its thoughts look different", () => {
        const text = exportText({ version: 2, thoughts: { items: [] } });

        expect(() => parseImport(text)).toThrow(invalidVersion);
    });

    it("rejects the whole file if one thought is invalid", () => {
        const text = exportText({ thoughts: [makeThought(), { id: "a" }] });

        expect(() => parseImport(text)).toThrow(invalidImportData);
    });
});
