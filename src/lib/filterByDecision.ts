import type { DeskDecision, Thought } from "../types";

export function filterByDecision(
    thoughts: Thought[],
    decision: DeskDecision,
): Thought[] {
    return thoughts.filter((f) => f.decision === decision);
}
