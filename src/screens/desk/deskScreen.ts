import { uiTexts } from "../../data/uiTexts";
import { errorCard } from "../../components/errorCard";
import { DESK_DECISIONS } from "../../data/deskDecisions";
import { displayError } from "../../lib/displayError";
import { displayToast } from "../../lib/displayToast";
import {
    filterByDecision,
    filterUnclosedThoughts,
} from "../../thoughts/filters";
import { toErrorMessage } from "../../lib/toErrorMessage";
import { loadThoughts } from "../../storage/loadThoughts";
import { updateThought } from "../../storage/updateThought";
import type { Thought } from "../../types";
import { deskList } from "./deskList";
import { screenShell } from "../screenShell";

export function deskScreen(): HTMLDivElement {
    let thoughts: Thought[] = [];

    const desk = screenShell(uiTexts.desk.heading);

    const listContainer = document.createElement("div");
    listContainer.className = "flex flex-col gap-2";
    desk.append(listContainer);

    render();

    desk.addEventListener("click", (event) => {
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
            displayToast(uiTexts.desk.done, false);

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

    return desk;
}
