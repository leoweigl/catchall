import type { Thought } from "../../types";

export function filterUndecidedThoughts(thoughts: Thought[]): Thought[] {
    return thoughts.filter(t => t.decision === undefined );
}