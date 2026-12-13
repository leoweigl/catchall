import { uiTexts } from "./uiTexts";
export const CAPTURE_ROUTE = {
    hash: "#/capture",
    text: uiTexts.nav.capture,
} as const;

export const REVIEW_ROUTE = {
    hash: "#/review",
    text: uiTexts.nav.review,
} as const;

export const DESK_ROUTE = {
    hash: "#/desk",
    text: uiTexts.nav.desk,
} as const;

export const ARCHIVE_ROUTE = {
    hash: "#/archive",
    text: uiTexts.nav.archive,
} as const;

export const routes = [CAPTURE_ROUTE, REVIEW_ROUTE, DESK_ROUTE] as const;
