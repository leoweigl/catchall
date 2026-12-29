import type { URGENCY, WEIGHT, KIND, DECISION } from "./data/optionGroup";

export type OptionGroup = {
    name: Name;
    optionValues: readonly string[];
};

export type Thought = {
    id: string;
    text: string;
    createdAt: number;
    urgency?: Urgency;
    weight?: Weight;
    kind?: Kind;
    decision?: Decision;
    closedAt?: number;
    updatedAt: number;
};

export type ThoughtInput = Pick<
    Thought,
    "text" | "urgency" | "weight" | "kind"
>;
export type ClosedThought = Thought & { closedAt: number };

export type Urgency = (typeof URGENCY.optionValues)[number];
export type Weight = (typeof WEIGHT.optionValues)[number];
export type Kind = (typeof KIND.optionValues)[number];
export type Decision = (typeof DECISION.optionValues)[number];
export type Name = "urgency" | "weight" | "kind" | "decision";

export type DeskDecision = Exclude<Decision, "release">;

export type AxisValues = {
    urgency: Urgency;
    weight: Weight;
    kind: Kind;
};

export type ChipColors = {
    [K in keyof AxisValues]: Record<AxisValues[K], string[]>;
};

export type LabelValues = AxisValues & { decision: Decision };

export type ValueLabels = {
    [K in keyof LabelValues]: Record<LabelValues[K], string>;
};

export type ThoughtExport = {
    app: "catchall";
    version: 1;
    exportedAt: number;
    thoughts: Thought[];
};
