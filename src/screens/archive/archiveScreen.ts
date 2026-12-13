import { uiTexts } from "../../data/uiTexts";
import { filterClosedThoughts } from "../../lib/filterClosedThoughts";
import { loadThoughts } from "../../storage/loadThoughts";
import { screenShell } from "../screenShell";
import { archiveList } from "./archiveList";
import { sortThoughtsByClosed } from "./sortThoughtsByClosed";

export function archiveScreen(): HTMLDivElement {
    const thoughts = loadThoughts();

    const archive = screenShell(uiTexts.archive.heading);
    archive.append(
        archiveList(sortThoughtsByClosed(filterClosedThoughts(thoughts))),
    );

    return archive;
}
