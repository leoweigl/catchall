import type { Urgency, Weight } from "../types";

export const urgencyOrder: Record<Urgency, number> = {
    now: 0,
    soon: 2,
    someday: 3,
};

export const weightOrder: Record<Weight, number> = {
    heavy: 0,
    medium: 1,
    light: 2,
};
