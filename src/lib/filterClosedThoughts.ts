import type { ClosedThought, Thought } from "../types";

export function filterClosedThoughts(thoughts: Thought[]): ClosedThought[] {
    return thoughts.filter((t): t is ClosedThought => t.closedAt !== undefined );
}