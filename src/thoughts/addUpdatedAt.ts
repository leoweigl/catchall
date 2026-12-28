import { isObject } from "../lib/typeGuards";

export function addUpdatedAt(value: unknown): unknown {
    if (Array.isArray(value)) {
        value = value.map((t: unknown) => {
            if (!isObject(t)) return t;

            if ("createdAt" in t && !("updatedAt" in t)) {
                return {
                    ...t,
                    updatedAt: t.createdAt,
                };
            }

            return t;
        });
    }

    return value;
}
