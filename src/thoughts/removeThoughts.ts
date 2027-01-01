import type { Thought } from "../types";

export function removeThoughts(thoughts: Thought[], ids: string[]): Thought[] {
    return thoughts.filter((t) => !ids.includes(t.id));
}
