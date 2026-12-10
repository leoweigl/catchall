import type { Thought } from "../../types";

export function isUnclassified(thought: Thought): boolean {
    return (
        thought.kind === undefined &&
        thought.urgency === undefined &&
        thought.weight === undefined
    );
}
