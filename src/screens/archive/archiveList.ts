import { uiTexts } from "../../data/uiTexts";
import { emptyThoughtInfo } from "../../components/emptyThoughtInfo";
import type { ClosedThought } from "../../types";

export function archiveList(thoughts: ClosedThought[]): HTMLElement {
    const archiveList = document.createElement("section");
    archiveList.className = `
        flex flex-col gap-2
    `;

    const list = document.createElement("ul");
    list.className = `
        flex flex-col gap-1
        mb-2
    `;

    if (thoughts.length === 0) {
        const info = emptyThoughtInfo(uiTexts.archive.empty);
        info.classList.add("mt-1");
        archiveList.append(info);
        return archiveList;
    }

    thoughts.forEach((t) => {
        const entry = document.createElement("li");
        entry.className = `
            flex gap-1
            items-center
            rounded-xl
            shadow-sm
            even:bg-mist-100
            odd:bg-mist-50
        `;

        const card = document.createElement("div");
        card.className = `
            flex sm:justify-between flex-col sm:flex-row gap-1 sm:items-center
            min-w-0
            flex-1
            px-4 py-2
        `;

        const title = document.createElement("span");
        title.textContent = t.text;
        title.className = `
            sm:text-lg text-base
            sm:min-w-0
            font-semibold
            break-words
        `;

        const date = new Date(t.closedAt);
        const subtitle = document.createElement("span");
        subtitle.textContent = uiTexts.archive.doneOn(
            date.toLocaleDateString(),
        );
        subtitle.className = `
            sm:text-lg text-base
            shrink-0
            text-mist-800
            rounded-lg
            bg-orange-700/15
            px-2
            self-start
        `;

        card.append(title, subtitle);
        entry.append(card);
        list.append(entry);
    });

    archiveList.append(list);

    return archiveList;
}
