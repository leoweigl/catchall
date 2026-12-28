import type { Thought } from "../types";
import { loadThoughts } from "./loadThoughts";
import { saveThoughtList } from "./saveThoughtList";

export function updateThought(updated: Thought) {
    let thoughts = loadThoughts();

    thoughts = thoughts.map((t) => {
        if (t.id === updated.id) {
            return {
                ...updated,
                updatedAt: Date.now(),
            };
        }
        return t;
    });

    saveThoughtList(thoughts);
}
