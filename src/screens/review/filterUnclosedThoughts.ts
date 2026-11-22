import type { Thought } from "../../types";

export function filterUnclosedThoughts(thoughts: Thought[]): Thought[] {
    return thoughts.filter(t => t.closedAt === undefined );
}