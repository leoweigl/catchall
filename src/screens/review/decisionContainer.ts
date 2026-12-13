import { uiTexts } from "../../data/uiTexts";
import { reviewButtons } from "./reviewButtons";

export function decisionContainer(): HTMLDivElement {
    const decisionContainer = document.createElement("div");
    decisionContainer.className = `
        flex flex-col items-center
        border-2 border-indigo-700
        shadow-sm
        bg-orange-100
        rounded-2xl
        py-4 px-4
    `;

    const decisionQuestion = document.createElement("p");
    decisionQuestion.textContent = uiTexts.review.question;
    decisionQuestion.className = `
        text-lg sm:text-xl
        font-semibold
        text-center
    `;

    decisionContainer.append(decisionQuestion);
    decisionContainer.append(reviewButtons());

    return decisionContainer;
}
