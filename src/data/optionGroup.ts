import type { OptionGroup } from "../types";

export const URGENCY = {
    title: "Urgency",
    name: "urgency",
    optionValues: ["now", "soon", "someday"],
} as const satisfies OptionGroup;

export const WEIGHT = {
    title: "Weight",
    name: "weight",
    optionValues: ["heavy", "medium", "light"],
} as const satisfies OptionGroup;

export const KIND = {
    title: "Kind",
    name: "kind",
    optionValues: ["idea", "worry", "reminder", "question"],
} as const satisfies OptionGroup;

export const DECISION = {
    title: "Decision",
    name: "decision",
    optionValues: ["do", "clarify", "release", "discuss"],
} as const satisfies OptionGroup;

export const optionGroupList = [URGENCY, WEIGHT, KIND];
