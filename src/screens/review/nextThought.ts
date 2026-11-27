import { loadThoughts } from "../../storage/loadThoughts";
import type { Thought } from "../../types";
import { filterUndecidedThoughts } from "./filterUndecidedThoughts";
import { filterUnclosedThoughts } from "./filterUnclosedThoughts";
import { sortThoughts } from "./sortThoughts";

export function nextThought(): Thought | undefined {
    let thoughts = loadThoughts();
    thoughts = filterUnclosedThoughts(thoughts);
    thoughts = filterUndecidedThoughts(thoughts);
    thoughts = sortThoughts(thoughts);

    return thoughts.at(0);
}