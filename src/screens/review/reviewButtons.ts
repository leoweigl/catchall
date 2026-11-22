import { DECISION } from "../../data/optionGroup";
import { reviewButton } from "./reviewButton";
import { reviewButtonLabel } from "./reviewButtonLabel";

export function reviewButtons(): HTMLDivElement {
    const reviewButtons: HTMLDivElement = document.createElement("div");
    reviewButtons.className = "flex gap-2 py-2"

    DECISION.optionValues.forEach(d => {
        const button = reviewButton();
        const label = reviewButtonLabel();
        label.textContent = d.text;
        button.value = d.value;
        button.name = DECISION.name;

        label.append(button);
        reviewButtons.append(label);
    });

    return reviewButtons;
}