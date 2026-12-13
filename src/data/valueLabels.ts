import type { LabelValues, ValueLabels } from "../types";

const valueLabels: ValueLabels = {
    urgency: { now: "Now", soon: "Soon", someday: "Someday" },
    weight: { heavy: "Heavy", medium: "On my mind", light: "No big deal" },
    kind: {
        idea: "Idea",
        worry: "Worry",
        reminder: "Reminder",
        question: "Question",
    },
    decision: {
        do: "To Do",
        clarify: "Clarify",
        release: "Release",
        discuss: "Discuss",
    },
};

export function valueLabel<K extends keyof LabelValues>(
    name: K,
    value: LabelValues[K],
): string {
    return valueLabels[name][value];
}
