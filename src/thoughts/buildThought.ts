import { uiTexts } from "../data/uiTexts";
import type { Thought, ThoughtInput } from "../types";

export function buildThought(input: ThoughtInput): Thought {
    if (input.text.trim().length === 0) {
        throw new Error(uiTexts.errors.emptyThought);
    }

    const now = Date.now();

    return {
        ...input,
        id: crypto.randomUUID(),
        createdAt: now,
        updatedAt: now,
    };
}
