import type { OptionGroup } from "../types";

export const URGENCY = {
    name: "urgency",
    optionValues: ["now", "soon", "someday"],
} as const satisfies OptionGroup;

export const WEIGHT = {
    name: "weight",
    optionValues: ["heavy", "medium", "light"],
} as const satisfies OptionGroup;

export const KIND = {
    name: "kind",
    optionValues: ["idea", "worry", "reminder", "question"],
} as const satisfies OptionGroup;

export const DECISION = {
    name: "decision",
    optionValues: ["do", "clarify", "release", "discuss"],
} as const satisfies OptionGroup;

export const optionGroupList = [URGENCY, WEIGHT, KIND];
