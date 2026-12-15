import { urgencyOrder, weightOrder } from "../data/sortRanks";
import type { ClosedThought, Thought } from "../types";

export function sortThoughts(thoughts: Thought[]): Thought[] {
    return thoughts.toSorted((a, b) => {
        const urgency = rankUrgency(a) - rankUrgency(b);

        if (urgency !== 0) {
            return urgency;
        }

        const weight = rankWeight(a) - rankWeight(b);

        if (weight !== 0) {
            return weight;
        }

        return a.createdAt - b.createdAt;
    });
}

export function sortThoughtsByClosed(
    thoughts: ClosedThought[],
): ClosedThought[] {
    return thoughts.toSorted((a, b) => b.closedAt - a.closedAt);
}

function rankUrgency(thought: Thought): number {
    if (isUnclassified(thought)) {
        return 1;
    }

    if (thought.urgency !== undefined) {
        return urgencyOrder[thought.urgency];
    }

    return 4;
}

function rankWeight(thought: Thought): number {
    if (thought.weight !== undefined) {
        return weightOrder[thought.weight];
    }

    return 3;
}

function isUnclassified(thought: Thought): boolean {
    return (
        thought.kind === undefined &&
        thought.urgency === undefined &&
        thought.weight === undefined
    );
}
