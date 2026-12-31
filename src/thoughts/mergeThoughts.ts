import type { Thought } from "../types";

export function mergeThoughts(
    current: Thought[],
    imported: Thought[],
): Thought[] {
    const thoughtMap = new Map<string, Thought>();

    current.forEach((t) => thoughtMap.set(t.id, t));

    imported.forEach((t) => {
        const c = thoughtMap.get(t.id);

        if (c === undefined || c.updatedAt < t.updatedAt) {
            thoughtMap.set(t.id, t);
        }
    });

    return [...thoughtMap.values()];
}
