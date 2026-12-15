import { uiTexts } from "../../data/uiTexts";
import { isKind, isUrgency, isWeight } from "../../lib/typeGuards";
import type { ThoughtInput } from "../../types";

export function readFormData(data: FormData): ThoughtInput {
    const text = data.get("thought");
    const urgency = data.get("urgency");
    const weight = data.get("weight");
    const kind = data.get("kind");

    if (typeof text !== "string") {
        console.error(
            "readFormData: field 'thought' is missing or not a string:",
            text,
        );
        throw new Error(uiTexts.errors.formUnreadable);
    }

    return {
        text: text,
        urgency: isUrgency(urgency) ? urgency : undefined,
        weight: isWeight(weight) ? weight : undefined,
        kind: isKind(kind) ? kind : undefined,
    };
}
