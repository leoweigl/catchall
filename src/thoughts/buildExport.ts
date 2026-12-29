import type { Thought, ThoughtExport } from "../types";

export function buildExport(
    exportedAt: number,
    thoughts: Thought[],
): ThoughtExport {
    return { app: "catchall", version: 1, exportedAt, thoughts };
}
