import { uiTexts } from "../../data/uiTexts";
import { optionChips } from "../../components/optionChips";
import { valueLabel } from "../../data/valueLabels";
import { emptyThoughtInfo } from "../../components/emptyThoughtInfo";
import type { DeskDecision, Thought } from "../../types";
import { listHeading } from "./listHeading";

export function deskList(
    option: DeskDecision,
    thoughts: Thought[],
): HTMLElement {
    const deskList = document.createElement("section");

    const optionText = valueLabel("decision", option);

    deskList.className = `
        flex flex-col gap-2
        py-2
    `;

    const heading = listHeading(optionText);
    deskList.append(heading);

    const list = document.createElement("ul");
    list.className = `
        flex flex-col gap-2
        mb-2
    `;

    if (thoughts.length === 0) {
        const info = emptyThoughtInfo(uiTexts.desk.empty(optionText));
        info.classList.add("mt-1");
        deskList.append(info);
        return deskList;
    }

    thoughts.forEach((t) => {
        const entry = document.createElement("li");
        entry.className = `
            flex gap-1
            rounded-2xl bg-orange-50
            drop-shadow-sm
            items-center
            px-4 py-2
            border-2 border-orange-50
            hover:scale-102 hover:drop-shadow-lg hover:border-orange-700
            duration-200
        `;

        const card = document.createElement("div");
        card.className = `
            flex flex-col gap-2
            min-w-0
            flex-1
        `;

        const title = document.createElement("span");
        title.textContent = t.text;
        title.className = `
            font-semibold
            sm:text-xl text-lg
            break-words
        `;

        const chips = optionChips(t);
        chips.className = `
            flex flex-wrap items-start
            flex-row gap-1
        `;

        const button = document.createElement("button");
        button.textContent = "";
        button.className = `
            size-6 rounded-xl
            border-2 border-indigo-800
            bg-indigo-50
            shrink-0
            hover:bg-indigo-200 hover:cursor-pointer
            active:scale-98 duration-200
        `;
        button.dataset.id = t.id;
        button.ariaLabel = uiTexts.desk.markAsDone(t.text);
        card.append(title, chips);
        entry.append(card, button);
        list.append(entry);
    });

    deskList.append(list);

    heading.addEventListener("click", () => {
        list.classList.toggle("hidden");
        const isOpen = heading.ariaExpanded === "true";
        heading.ariaExpanded = String(!isOpen);
        list.classList.toggle("hidden", isOpen);
    });

    return deskList;
}
