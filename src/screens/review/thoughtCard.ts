import { optionChips } from "../../components/optionChips";
import type { Thought } from "../../types";
import { decisionContainer } from "./decisionContainer";

export function thoughtCard(thought: Thought): HTMLDivElement {
    const thoughtCard = document.createElement("div");
    thoughtCard.className = `
        rounded-2xl
        bg-mist-50
        sm:py-6 py-4
        sm:px-6 px-4
        flex flex-col items-center
        sm:gap-4 gap-2
        shadow-md
    `;

    const title = document.createElement("p");
    title.className = `
        font-semibold
        text-mist-900
        sm:text-3xl text-2xl
        break-words
        max-w-full
    `;
    title.textContent = thought.text;

    thoughtCard.append(title);
    thoughtCard.append(optionChips(thought));

    thoughtCard.append(decisionContainer());

    return thoughtCard;
}
