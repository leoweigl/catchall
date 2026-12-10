import { optionChips } from "../../components/optionChips";
import type { Thought } from "../../types";
import { decisionContainer } from "./decisionContainer";

export function thoughtCard(thought: Thought): HTMLDivElement {
    const thoughtCard = document.createElement("div");
    thoughtCard.className =
        "rounded-xl bg-orange-50 px-4 py-4 flex flex-col gap-2 items-center shadow-md";

    const title = document.createElement("p");
    title.className = "font-semibold text-indigo-700 text-3xl";
    title.textContent = thought.text;

    thoughtCard.append(title);
    thoughtCard.append(optionChips(thought));

    thoughtCard.append(decisionContainer());

    return thoughtCard;
}
