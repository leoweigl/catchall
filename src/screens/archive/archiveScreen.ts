import { uiTexts } from "../../data/uiTexts";
import { filterClosedThoughts } from "../../lib/filterClosedThoughts";
import { loadThoughts } from "../../storage/loadThoughts";
import { screenHeading } from "../screenHeading";
import { archiveList } from "./archiveList";
import { sortThoughtsByClosed } from "./sortThoughtsByClosed";

export function archiveScreen(): HTMLDivElement {
    const thoughts = loadThoughts();

    const archiveScreen = document.createElement("div");
    archiveScreen.className = "flex flex-col gap-2";

    const archiveHeader = screenHeading();
    archiveHeader.textContent = uiTexts.archive.heading;
    archiveScreen.append(archiveHeader);

    archiveScreen.append(
        archiveList(sortThoughtsByClosed(filterClosedThoughts(thoughts))),
    );

    return archiveScreen;
}
