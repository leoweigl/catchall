import type { ClosedThought } from "../../types";

export function sortThoughtsByClosed(
    thoughts: ClosedThought[],
): ClosedThought[] {
    return thoughts.toSorted((a, b) => b.closedAt - a.closedAt);
}
