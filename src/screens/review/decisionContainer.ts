import { reviewButtons } from "./reviewButtons";

export function decisionContainer(): HTMLDivElement {
    const decisionContainer = document.createElement("div");
    decisionContainer.className =
        "mt-4 mb-2 border-2 border-indigo-700 shadow-sm bg-orange-100 flex flex-col items-center rounded-2xl py-3 px-4";

    const decisionQuestion = document.createElement("p");
    decisionQuestion.textContent =
        "How do you want to proceed with this thought?";
    decisionQuestion.className = "font-semibold";

    decisionContainer.append(decisionQuestion);
    decisionContainer.append(reviewButtons());

    return decisionContainer;
}
