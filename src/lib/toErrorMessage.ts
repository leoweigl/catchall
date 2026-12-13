import { uiTexts } from "../data/uiTexts";
export function toErrorMessage(e: unknown): string {
    if (e instanceof Error) return e.message;
    return uiTexts.errors.generic;
}
