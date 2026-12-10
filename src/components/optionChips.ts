import { chipClasses } from "../data/chipColors";
import { optionGroupList } from "../data/optionGroup";
import type { Thought } from "../types";

export function optionChips(thought: Thought): HTMLDivElement {
    const chips = document.createElement("div");
    chips.className = "flex flex-wrap items-center justify-center gap-2";

    optionGroupList.forEach((oG) => {
        const chipText = oG.optionValues.find(
            (oV) => oV.value === thought[oG.name],
        )?.text;

        if (chipText !== undefined) {
            const chip = document.createElement("span");
            const option = thought[oG.name];
            chip.className = `
                sm:text-lg text-base
                rounded-2xl
                px-3 py-1
                leading-tight
                flex items-center
                border
            `;

            if (option !== undefined) {
                chip.classList.add(...chipClasses(oG.name, option));
            }

            chip.textContent = chipText;
            chips.append(chip);
        }
    });

    return chips;
}
