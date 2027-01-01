import type { AxisValues } from "../types";

export const uiTexts = {
    app: {
        title: "catchall",
        menu: "Menu",
    },
    nav: {
        capture: "Capture",
        review: "Review",
        desk: "Desk",
        archive: "Archive",
    },
    menu: {
        export: "Export Thoughts",
        import: "Import Thoughts",
        imported: "Import successful",
    },
    capture: {
        heading: "Capture Thoughts",
        inputLabel: "Your thoughts",
        placeholder: "what's on your mind?",
        axisTitles: {
            urgency: "Urgency",
            weight: "Weight",
            kind: "Kind",
        } satisfies Record<keyof AxisValues, string>,
        submit: "Drop it",
        saved: "Your thought was saved!",
    },
    review: {
        heading: "Review Thoughts",
        question: "How do you want to proceed with this thought?",
        empty: "All thoughts sorted!",
    },
    desk: {
        heading: "Desk",
        empty: (decision: string) => `No '${decision}'-Thought left.`,
        markAsDone: (thought: string) => `Mark as done: ${thought}`,
        markAsDoneHint: "Mark as done",
        done: "Done – moved to archive",
    },
    archive: {
        heading: "Archive",
        empty: "No thoughts archived.",
        doneOn: (date: string) => `Done on ${date}`,
    },
    errors: {
        prefix: "Error: ",
        generic: "Something went wrong. Try again later.",
        formUnreadable:
            "Couldn't save your thought. Please reload and try again.",
        emptyThought: "Thought can't be empty.",
        notFound: "Thought not found",
        invalidData: "Loaded data is invalid",
        invalidImportData: "Imported data is invalid",
        invalidVersion:
            "This file was created with a newer version of catchall",
    },
} as const;
