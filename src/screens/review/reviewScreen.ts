import { isDecision } from "../../lib/typeGuards";
import { updateThought } from "../../storage/updateThought";
import type { Thought } from "../../types";
import { nextThought } from "./nextThought";
import { thoughtCard } from "./thoughtCard";

export function reviewScreen(): HTMLDivElement {
    function render() {
        currentThought = nextThought();
        const next = currentThought === undefined ? emptyThoughtContainer() : thoughtCard(currentThought);
        
        content.replaceWith(next);
        content = next;
    }

    function emptyThoughtContainer(): HTMLDivElement {
        const container = document.createElement("div");
        container.className = "flex flex-col items-center";

        const emptyText = document.createElement("p");
        emptyText.className = "bg-mist-300 text-mist-700 px-3 py-1 rounded-xl font-semibold"
        emptyText.textContent = "All thoughts sorted!"
        container.append(emptyText);

        return container;
    }

    const reviewScreen = document.createElement("div");
    reviewScreen.className = "flex flex-col gap-2"

    const reviewHeading = document.createElement("h2");
    reviewHeading.className = "text-2xl font-bold"
    reviewHeading.textContent = "Review Thoughts";

    let currentThought: Thought | undefined;
    let content: HTMLElement = document.createElement("div");

    reviewScreen.append(reviewHeading, content);
    render();

    reviewScreen.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) return;

        const button = event.target.closest("[data-decision]")
        if (!(button instanceof HTMLElement)) return;

        const decision = button.dataset.decision;
        if (!isDecision(decision)) return;

        if (currentThought === undefined) return;
        const updated = { ...currentThought, decision}

        if (decision === "release") {
            updated.closedAt = Date.now();
        }

        updateThought(updated);
        render();
    })

    return reviewScreen;
}