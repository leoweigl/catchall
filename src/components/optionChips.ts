import { chipClasses } from "../data/chipColors";
import { optionGroupList } from "../data/optionGroup";
import { valueLabel } from "../data/valueLabels";
import type { Thought } from "../types";

export function optionChips(thought: Thought): HTMLDivElement {
    const chips = document.createElement("div");
    chips.className = "flex flex-wrap items-center justify-center gap-2";

    optionGroupList.forEach((oG) => {
        const option = thought[oG.name];

        if (option !== undefined) {
            const chip = document.createElement("span");
            chip.className = `
                sm:text-lg text-base
                rounded-2xl
                px-3 py-1
                leading-tight
                flex items-center
                border
            `;

            chip.classList.add(...chipClasses(oG.name, option));
            chip.textContent = valueLabel(oG.name, option);
            chips.append(chip);
        }
    });

    return chips;
}
