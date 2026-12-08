export const CAPTURE_ROUTE = {
    hash: "#/capture",
    text: "Capture"
} as const;

export const REVIEW_ROUTE = {
    hash: "#/review",
    text: "Review"
} as const;

export const DESK_ROUTE = {
    hash: "#/desk",
    text: "Desk"
} as const;

export const ARCHIVE_ROUTE = {
    hash: "#/archive",
    text: "Archive"
} as const;

export const routes = [
    CAPTURE_ROUTE, REVIEW_ROUTE, DESK_ROUTE
] as const;