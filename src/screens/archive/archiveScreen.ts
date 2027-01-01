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

    const archiveContainer = document.createElement("form");
    archiveContainer.className = "flex flex-col gap-2";
    archive.append(archiveContainer);

    render();

    function render() {
        try {
            const thoughts = loadThoughts();

            archiveContainer.replaceChildren(
                archiveList(
                    sortThoughtsByClosed(filterClosedThoughts(thoughts)),
                ),
            );
        } catch (e) {
            archiveContainer.replaceChildren(errorCard(toErrorMessage(e)));
        }
    }

    return archive;
}
