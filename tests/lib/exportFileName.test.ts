import { describe, expect, it } from "vitest";
import { exportFileName } from "../../src/lib/exportFileName";

// new Date(year, month, …) uses local time, and months start at 0
describe("exportFileName", () => {
    it("contains the date of the export", () => {
        const exportedAt = new Date(2026, 11, 30, 16).getTime();

        expect(exportFileName(exportedAt)).toBe("catchall-2026-12-30.json");
    });

    it("pads month and day with a leading zero", () => {
        const exportedAt = new Date(2027, 2, 5, 16).getTime();

        expect(exportFileName(exportedAt)).toBe("catchall-2027-03-05.json");
    });

    it("uses the local date shortly after midnight", () => {
        const exportedAt = new Date(2027, 0, 1, 0, 30).getTime();

        expect(exportFileName(exportedAt)).toBe("catchall-2027-01-01.json");
    });
});
