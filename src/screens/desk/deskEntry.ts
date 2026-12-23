import { optionChips } from "../../components/optionChips";
import { uiTexts } from "../../data/uiTexts";
import type { Thought } from "../../types";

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
    button.textContent = "";
    button.className = `
        size-6 rounded-xl
        border-2 border-accent-700
        bg-accent-50
        shrink-0
        hover:bg-accent-200 hover:cursor-pointer
        focus-visible:focus-ring
        active:scale-98 duration-200
    `;

    button.dataset.id = t.id;
    button.ariaLabel = uiTexts.desk.markAsDone(t.text);

    card.append(title, chips);
    entry.append(card, button);

    return entry;
}
