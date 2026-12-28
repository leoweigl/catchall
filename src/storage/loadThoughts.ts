import { uiTexts } from "../data/uiTexts";
import { isThoughtList } from "../lib/typeGuards";
import { addUpdatedAt } from "../thoughts/addUpdatedAt";
import type { Thought } from "../types";
import { STORAGE_KEY } from "./storageKey";

export function loadThoughts(): Thought[] {
    let thoughts: Thought[] = [];

    const raw = localStorage.getItem(STORAGE_KEY);

    if (raw !== null) {
        const parsed = addUpdatedAt(JSON.parse(raw));

        if (isThoughtList(parsed)) {
            thoughts = parsed;
        } else {
            throw new Error(uiTexts.errors.invalidData);
        }
    }

    return thoughts;
}
