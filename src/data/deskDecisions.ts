import type { DeskDecision } from "../types";

export const DESK_DECISIONS = [
    "do",
    "clarify",
    "discuss",
] as const satisfies readonly DeskDecision[];
