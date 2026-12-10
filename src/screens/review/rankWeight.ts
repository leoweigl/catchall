import { weightOrder } from "../../data/sortRanks";
import type { Thought } from "../../types";

export function rankWeight(thought: Thought): number {
    if (thought.weight !== undefined) {
        return weightOrder[thought.weight];
    }

    return 3;
}
