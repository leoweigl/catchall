import { uiTexts } from "../../data/uiTexts";
import { emptyThoughtInfo } from "../../components/emptyThoughtInfo";
import { errorCard } from "../../components/errorCard";
import { displayError } from "../../lib/displayError";
import { toErrorMessage } from "../../lib/toErrorMessage";
import { isDecision } from "../../lib/typeGuards";
import { updateThought } from "../../storage/updateThought";
import type { Thought } from "../../types";
import { screenHeading } from "../screenHeading";
import { nextThought } from "./nextThought";
import { thoughtCard } from "./thoughtCard";

export function reviewScreen(): HTMLDivElement {
    function render() {
        let next: HTMLElement;
        try {
            currentThought = nextThought();
            next =
                currentThought === undefined
                    ? emptyThoughtInfo(uiTexts.review.empty)
                    : thoughtCard(currentThought);
        } catch (e) {
            next = errorCard(toErrorMessage(e));
        }
        content.replaceWith(next);
        content = next;
    }

    const reviewScreen = document.createElement("div");
    reviewScreen.className = "flex flex-col gap-2";

    const reviewHeading = screenHeading();
    reviewHeading.textContent = uiTexts.review.heading;

    let currentThought: Thought | undefined;
    let content: HTMLElement = document.createElement("div");

    reviewScreen.append(reviewHeading, content);
    render();

    reviewScreen.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) return;

        const button = event.target.closest("[data-decision]");
        if (!(button instanceof HTMLElement)) return;

        const decision = button.dataset.decision;
        if (!isDecision(decision)) return;

        if (currentThought === undefined) return;
        const updated = { ...currentThought, decision };

        if (decision === "release") {
            updated.closedAt = Date.now();
        }

        try {
            updateThought(updated);
        } catch (e) {
            displayError(e);
            return;
        }

        render();
    });

    return reviewScreen;
}
