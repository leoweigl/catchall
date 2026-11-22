import type { OptionGroup } from "../types";

export const chipColors: Record<OptionGroup["name"], string> = {
    urgency: "bg-amber-200",
    weight: "bg-violet-200",
    kind: "bg-emerald-200",
    decision: "bg-mauve-200"
};