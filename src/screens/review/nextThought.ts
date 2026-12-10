import { loadThoughts } from "../../storage/loadThoughts";
import type { Thought } from "../../types";
import { filterUndecidedThoughts } from "../../lib/filterUndecidedThoughts";
import { filterUnclosedThoughts } from "../../lib/filterUnclosedThoughts";
import { sortThoughts } from "./sortThoughts";

export function nextThought(): Thought | undefined {
    let thoughts = loadThoughts();
    thoughts = filterUnclosedThoughts(thoughts);
    thoughts = filterUndecidedThoughts(thoughts);
    thoughts = sortThoughts(thoughts);

    return thoughts.at(0);
}
