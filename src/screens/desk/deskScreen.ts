import { uiTexts } from "../../data/uiTexts";
import { errorCard } from "../../components/errorCard";
import { DESK_DECISIONS } from "../../data/deskDecisions";
import { displayError } from "../../lib/displayError";
import { filterByDecision } from "../../lib/filterByDecision";
import { filterUnclosedThoughts } from "../../lib/filterUnclosedThoughts";
import { toErrorMessage } from "../../lib/toErrorMessage";
import { loadThoughts } from "../../storage/loadThoughts";
import { updateThought } from "../../storage/updateThought";
import type { Thought } from "../../types";
import { screenHeading } from "../screenHeading";
import { deskList } from "./deskList";

export function deskScreen(): HTMLDivElement {
    let thoughts: Thought[] = [];

    const deskScreen = document.createElement("div");
    deskScreen.className = "flex flex-col gap-2";

    const deskHeading = screenHeading();
    deskHeading.textContent = uiTexts.desk.heading;
    deskScreen.append(deskHeading);

    const listContainer = document.createElement("div");
    listContainer.className = "flex flex-col gap-2";
    deskScreen.append(listContainer);

    render();

    deskScreen.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) return;

        const button = event.target.closest("[data-id]");
        if (!(button instanceof HTMLElement)) return;

        const entry = button.closest("li");
        if (entry?.classList.contains("line-through")) return;

        const currentThought = thoughts.find((t) => t.id === button.dataset.id);

        if (currentThought === undefined) {
            displayError(new Error(uiTexts.errors.notFound));
            return;
        }

        try {
            updateThought({ ...currentThought, closedAt: Date.now() });
            entry?.classList.add("line-through", "opacity-50");

            setTimeout(render, 500);
        } catch (e) {
            displayError(e);
        }
    });

    function render() {
        try {
            thoughts = loadThoughts();
        } catch (e) {
            listContainer.replaceChildren(errorCard(toErrorMessage(e)));
            return;
        }

        const lists = DESK_DECISIONS.map((dD) =>
            deskList(
                dD,
                filterUnclosedThoughts(filterByDecision(thoughts, dD)),
            ),
        );

        listContainer.replaceChildren(...lists);
    }

    return deskScreen;
}
