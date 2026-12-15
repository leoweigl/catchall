import { uiTexts } from "../../data/uiTexts";
import { filterClosedThoughts } from "../../thoughts/filters";
import { loadThoughts } from "../../storage/loadThoughts";
import { screenShell } from "../screenShell";
import { archiveList } from "./archiveList";
import { sortThoughtsByClosed } from "../../thoughts/sorting";

export function archiveScreen(): HTMLDivElement {
    const thoughts = loadThoughts();

    const archive = screenShell(uiTexts.archive.heading);
    archive.append(
        archiveList(sortThoughtsByClosed(filterClosedThoughts(thoughts))),
    );

    return archive;
}
