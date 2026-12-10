import type { AxisValues, ChipColors } from "../types";

const chipColors: ChipColors = {
    urgency: {
        now: ["bg-orange-600", "text-white", "border-orange-600"],
        soon: ["bg-orange-200", "border-orange-800", "text-orange-950"],
        someday: ["bg-orange-100", "border-orange-900", "text-orange-900"],
    },
    weight: {
        heavy: ["bg-stone-600", "text-white", "border-stone-600"],
        medium: ["bg-stone-300", "border-stone-500", "text-stone-950"],
        light: ["bg-stone-100", "border-stone-400", "text-stone-800"],
    },
    kind: {
        worry: ["bg-mauve-800", "text-white", "border-mauve-800"],
        reminder: ["bg-mauve-400", "border-mauve-400"],
        idea: ["bg-mauve-100", "border-mauve-400", "text-mauve-800"],
        question: ["bg-mauve-200", "border-mauve-500", "text-mauve-900"],
    },
};

export function chipClasses<K extends keyof AxisValues>(
    name: K,
    value: AxisValues[K],
): string[] {
    return chipColors[name][value];
}
