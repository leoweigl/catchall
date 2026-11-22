import type { Thought } from "../../types";
import { rankUrgency } from "./rankUrgency";
import { rankWeight } from "./rankWeight";

export function sortThoughts(thoughts: Thought[]): Thought[] {
    return thoughts.toSorted(
        (a, b) => {
            const urgency = rankUrgency(a) - rankUrgency(b);

            if (urgency !== 0) {
                return urgency;
            }

            const weight = rankWeight(a) - rankWeight(b);

            if (weight !== 0) {
                return weight;
            }

            return a.createdAt - b.createdAt;
        }
    );
}