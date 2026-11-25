import { optionChips } from "../../components/optionChips";
import { reviewButtons } from "./reviewButtons";
import { loadThoughts } from "../../storage/loadThoughts";
import { filterUnclosedThoughts } from "./filterUnclosedThoughts";
import { sortThoughts } from "./sortThoughts";

export function reviewScreen(): HTMLDivElement {
    const reviewHeader = document.createElement("h2");
    reviewHeader.className = "text-2xl font-bold"
    reviewHeader.textContent = "Review Thoughts";

    const reviewContainer = document.createElement("div");
    reviewContainer.className = "flex flex-col gap-2"
    reviewContainer.append(reviewHeader);

    const thoughtCard = document.createElement("div");
    reviewContainer.append(thoughtCard);

    let thoughts = loadThoughts();
    thoughts = filterUnclosedThoughts(thoughts);
    thoughts = sortThoughts(thoughts);

    const thought = thoughts.at(0);
    if (thought === undefined) {
        const container = document.createElement("div");
        container.className = "flex flex-col items-center";
        const empty = document.createElement("p");
        empty.className = "bg-mist-300 text-mist-700 px-3 py-1 rounded-xl font-semibold"
        empty.textContent = "All thoughts sorted!"
        container.append(empty);
        reviewContainer.append(container);
        return reviewContainer;
    }

    const title = document.createElement("p");
    const chip = optionChips(thought);
    const subtitle = document.createElement("p");
    subtitle.textContent = "How do you want to proceed with this thought?";

    title.className = "font-semibold text-indigo-700 text-2xl"
    subtitle.className = "font-semibold"
    thoughtCard.append(title);
    thoughtCard.append(chip);
    thoughtCard.className = "rounded-xl bg-orange-50 px-4 py-4 flex flex-col gap-2 items-center shadow-md"
    title.textContent = thought.text;

    const decisionContainer = document.createElement("div")
    decisionContainer.className = "mt-4 mb-2 border-1 border-indigo-700 shadow-sm bg-orange-100 flex flex-col items-center rounded-2xl py-3 px-4"
    decisionContainer.append(subtitle);
    decisionContainer.append(reviewButtons());
    thoughtCard.append(decisionContainer);

    return reviewContainer;
}