import { uiTexts } from "../data/uiTexts";
import { isObject, isThoughtList } from "../lib/typeGuards";
import type { Thought } from "../types";

export function parseImport(text: string): Thought[] {
    let importData: unknown;

    try {
        importData = JSON.parse(text);
    } catch {
        throw new Error(uiTexts.errors.invalidImportData);
    }

    if (
        !isObject(importData) ||
        !(
            "app" in importData &&
            "thoughts" in importData &&
            "version" in importData
        ) ||
        importData.app !== "catchall"
    ) {
        throw new Error(uiTexts.errors.invalidImportData);
    }

    if (importData.version !== 1) {
        throw new Error(uiTexts.errors.invalidVersion);
    }

    if (!isThoughtList(importData.thoughts)) {
        throw new Error(uiTexts.errors.invalidImportData);
    }

    return importData.thoughts;
}
