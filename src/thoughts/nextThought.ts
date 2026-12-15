import type { Thought } from "../types";
import { filterUnclosedThoughts, filterUndecidedThoughts } from "./filters";
import { sortThoughts } from "./sorting";

export function nextThought(thoughts: Thought[]): Thought | undefined {
    const open = filterUndecidedThoughts(filterUnclosedThoughts(thoughts));

    return sortThoughts(open).at(0);
}
