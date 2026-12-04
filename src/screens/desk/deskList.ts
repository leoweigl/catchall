import { optionChips } from "../../components/optionChips";
import { DECISION } from "../../data/optionGroup";
import { emptyThoughtInfo } from "../../components/emptyThoughtInfo";
import type { DeskDecision, Thought } from "../../types";

export function deskList(option: DeskDecision, thoughts: Thought[]): HTMLElement {
    const deskList = document.createElement("section");

    let optionText = DECISION.optionValues.find(oV => oV.value === option)?.text;

    deskList.className = `
        flex flex-col gap-2
        py-2
    `;

    const heading = document.createElement("h3");
    heading.textContent = optionText === undefined ? option : optionText;
    heading.className = `
        md:text-2xl md:font-bold
        text-xl font-semibold
        text-center
        md:py-2
        py-1
        drop-shadow-md
        border-2 border-indigo-800
        rounded-xl
        bg-white
        hover:bg-indigo-50 duration-150
    `;
    deskList.append(heading);

    const list = document.createElement("ul");
    list.className = `
        flex flex-col gap-2
        mb-2
    `;

    if (thoughts.length === 0) {
        const info = emptyThoughtInfo(`No '${optionText}'-Thought left.`)
        info.classList.add("mt-1");
        deskList.append(info);
        return deskList;
    }

    thoughts.forEach(t => {
        const entry = document.createElement("li");
        entry.className = `
            flex gap-1
            rounded-2xl bg-orange-50
            drop-shadow-sm
            items-center
            px-4 py-2
            border-2 border-orange-50
            hover:scale-102 hover:drop-shadow-lg hover:border-orange-700
            duration-150
        `;

        const card = document.createElement("div");
        card.className = `
            flex flex-col gap-2
            min-w-0
            flex-1
        `;

        const title = document.createElement("span");
        title.textContent = t.text;

        const chips = optionChips(t);
        chips.className = `
            flex flex-wrap items-start
            flex-row gap-1
        `;

        title.className = `
            font-semibold md:text-xl text-xl
            break-words
        `;

        const button = document.createElement("button");
        button.textContent = "";
        button.className = `
            size-6 rounded-xl
            border-2 border-indigo-800
            bg-indigo-50
            shrink-0
            hover:bg-indigo-200 hover:cursor-pointer
            active:scale-98 duration-75
        `;
        button.dataset.id = t.id;
        button.ariaLabel = `markAsDone: ${t.text}`;
        card.append(title, chips);
        entry.append(card, button);
        list.append(entry);
    });

    deskList.append(list);

    return deskList;
}