import { uiTexts } from "../../data/uiTexts";
import { filterClosedThoughts } from "../../thoughts/filters";
import { loadThoughts } from "../../storage/loadThoughts";
import { screenShell } from "../screenShell";
import { archiveList } from "./archiveList";
import { sortThoughtsByClosed } from "../../thoughts/sorting";
import { errorCard } from "../../components/errorCard";
import { toErrorMessage } from "../../lib/toErrorMessage";

export function archiveScreen(): HTMLDivElement {
    const archive = screenShell(uiTexts.archive.heading);
    try {
        const thoughts = loadThoughts();

        archive.append(
            archiveList(sortThoughtsByClosed(filterClosedThoughts(thoughts))),
        );
    } catch (e) {
        archive.append(errorCard(toErrorMessage(e)));
    }

    return archive;
}
