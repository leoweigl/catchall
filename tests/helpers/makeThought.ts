import type { Thought } from "../../src/types";

let counter = 0;

export function makeThought(overrides: Partial<Thought> = {}): Thought {
    counter++;
    return {
        id: `id-${counter}`,
        text: `Thought ${counter}`,
        createdAt: 1000,
        updatedAt: 1000,
        ...overrides,
    };
}

export function ids(thoughts: Thought[]): string[] {
    return thoughts.map((t) => t.id);
}
