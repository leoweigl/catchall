import { urgencyOrder } from "../../data/sortRanks";
import type { Thought } from "../../types";
import { isUnclassified } from "./isUnclassified";

export function rankUrgency(thought: Thought): number {    
    if (isUnclassified(thought)) {
        return 1;
    }
    
    if (thought.urgency !== undefined) {
        return urgencyOrder[thought.urgency];
    }

    return 4;
}