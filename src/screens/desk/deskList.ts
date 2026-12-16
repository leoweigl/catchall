import { uiTexts } from "../../data/uiTexts";
import { valueLabel } from "../../data/valueLabels";
import { emptyThoughtInfo } from "../../components/emptyThoughtInfo";
import type { DeskDecision, Thought } from "../../types";
import { listHeading } from "./listHeading";
import { deskEntry } from "./deskEntry";

export function deskList(
    option: DeskDecision,
    thoughts: Thought[],
): HTMLElement {
    const deskList = document.createElement("section");
    deskList.className = `
        flex flex-col gap-2
    `;

    const wrapper = document.createElement("div");
    wrapper.className = `
        mb-2
    `;

    const optionText = valueLabel("decision", option);
    const heading = listHeading(optionText);

    deskList.append(heading);
    deskList.append(wrapper);

    if (thoughts.length === 0) {
        const info = emptyThoughtInfo(uiTexts.desk.empty(optionText));
        wrapper.append(info);
    } else {
        const list = document.createElement("ul");
        list.className = `
            flex flex-col gap-2
        `;

        thoughts.forEach((t) => {
            list.append(deskEntry(t));
        });
        wrapper.append(list);
    }

    heading.addEventListener("click", () => {
        const isOpen = heading.ariaExpanded === "true";
        heading.ariaExpanded = String(!isOpen);
        wrapper.classList.toggle("hidden", isOpen);
    });

    return deskList;
}
