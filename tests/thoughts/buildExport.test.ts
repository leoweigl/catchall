import { describe, expect, it } from "vitest";
import { buildExport } from "../../src/thoughts/buildExport";
import { makeThought } from "../helpers/makeThought";

describe("buildExport", () => {
    it("wraps the thoughts with app, version and export time", () => {
        const thoughts = [makeThought(), makeThought()];

        expect(buildExport(1000, thoughts)).toEqual({
            app: "catchall",
            version: 1,
            exportedAt: 1000,
            thoughts,
        });
    });
});
