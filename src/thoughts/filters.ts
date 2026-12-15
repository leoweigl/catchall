import type { ClosedThought, DeskDecision, Thought } from "../types";

export function filterByDecision(
    thoughts: Thought[],
    decision: DeskDecision,
): Thought[] {
    return thoughts.filter((f) => f.decision === decision);
}

export function filterClosedThoughts(thoughts: Thought[]): ClosedThought[] {
    return thoughts.filter((t): t is ClosedThought => t.closedAt !== undefined);
}

export function filterUnclosedThoughts(thoughts: Thought[]): Thought[] {
    return thoughts.filter((t) => t.closedAt === undefined);
}

export function filterUndecidedThoughts(thoughts: Thought[]): Thought[] {
    return thoughts.filter((t) => t.decision === undefined);
}
