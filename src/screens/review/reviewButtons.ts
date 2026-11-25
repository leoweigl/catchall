import { DECISION } from "../../data/optionGroup";
import { reviewButton } from "./reviewButton";

export function reviewButtons(): HTMLDivElement {
    const reviewButtons: HTMLDivElement = document.createElement("div");
    reviewButtons.className = "flex flex-wrap gap-3 py-2"

    DECISION.optionValues.forEach(d => {
        const button = reviewButton();
        button.textContent = d.text;
        button.value = d.value;

        reviewButtons.append(button);
    });

    return reviewButtons;
}