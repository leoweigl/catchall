import type { OptionGroup } from "../types";

export const chipColors: Record<OptionGroup["name"], Record<string, string>> = {
    urgency: {
        "now": "bg-orange-300",
        "soon": "bg-orange-200",
        "someday": "bg-orange-100"
    },
    weight: {
        "heavy": "bg-stone-300",
        "medium": "bg-stone-200",
        "light": "bg-stone-100"
    },
    kind: {
        "worry": "bg-olive-200",
        "reminder": "bg-olive-200",
        "idea": "bg-olive-200",
        "question": "bg-olive-200"
    },
    decision: {}
};