import { optionChips } from "../../components/optionChips";
import { uiTexts } from "../../data/uiTexts";
import type { Thought } from "../../types";
import checkIcon from "../../assets/check.svg?raw";

export function deskEntry(t: Thought): HTMLElement {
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
    button.innerHTML = checkIcon;
    button.className = `
        size-6 rounded-xl
        flex items-center justify-center
        *:size-4
        text-accent-700/40
        border-2 border-accent-700
        bg-accent-50
        shrink-0
        hover:bg-accent-200 hover:cursor-pointer
        hover:text-accent-700 focus-visible:text-accent-700
        focus-visible:focus-ring
        active:scale-98 duration-200
    `;

    button.dataset.id = t.id;
    button.ariaLabel = uiTexts.desk.markAsDone(t.text);
    button.title = uiTexts.desk.markAsDoneHint;

    card.append(title, chips);
    entry.append(card, button);

    return entry;
}
