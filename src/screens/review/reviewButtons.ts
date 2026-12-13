import { DECISION } from "../../data/optionGroup";
import { valueLabel } from "../../data/valueLabels";
import { reviewButton } from "./reviewButton";

export function reviewButtons(): HTMLDivElement {
    const reviewButtons: HTMLDivElement = document.createElement("div");
    reviewButtons.className = `
        flex flex-wrap
        justify-center gap-4
        py-2
        mt-2 sm:mt-4
    `;

    DECISION.optionValues.forEach((d) => {
        const button = reviewButton();
        button.textContent = valueLabel("decision", d);
        button.dataset.decision = d;

        reviewButtons.append(button);
    });

    return reviewButtons;
}
