import { uiTexts } from "./uiTexts";

type NavLink = { hash: Route; textKey: keyof typeof uiTexts.nav };

export const CAPTURE_ROUTE = {
    hash: "#/capture",
    textKey: "capture",
} as const satisfies NavLink;

export const REVIEW_ROUTE = {
    hash: "#/review",
    textKey: "review",
} as const satisfies NavLink;

export const DESK_ROUTE = {
    hash: "#/desk",
    textKey: "desk",
} as const satisfies NavLink;

export const ARCHIVE_ROUTE = {
    hash: "#/archive",
    textKey: "archive",
} as const satisfies NavLink;

export const NAV_ROUTES = [CAPTURE_ROUTE, REVIEW_ROUTE, DESK_ROUTE] as const;
export const ROUTE_HASHES = [
    "#/capture",
    "#/review",
    "#/desk",
    "#/archive",
] as const;
export type Route = (typeof ROUTE_HASHES)[number];

export function isRoute(value: string): value is Route {
    return (ROUTE_HASHES as readonly string[]).includes(value);
}
