import { uiTexts } from "../data/uiTexts";
import { valueLabel } from "../data/valueLabels";
import type { AxisValues, LabelValues } from "../types";

export function chipGroup<K extends keyof AxisValues>(
    optionGroup: {
        name: K;
        optionValues: readonly LabelValues[K][];
    },
    form: HTMLFormElement,
): HTMLFieldSetElement {
    let lastChecked: string | null = null;
    const fieldset = document.createElement("fieldset");
    fieldset.className = "min-w-0";

    const optionTitle = document.createElement("legend");
    optionTitle.className = `
        font-semibold text-lg sm:text-xl
        md:text-xl
        mb-1 mt-2
    `;
    optionTitle.textContent = uiTexts.capture.axisTitles[optionGroup.name];

    const optionDiv = document.createElement("div");
    optionDiv.className = `
        flex flex-wrap items-center
        gap-2
    `;

    fieldset.append(optionTitle);
    fieldset.append(optionDiv);

    optionGroup.optionValues.forEach((option) => {
        const label = document.createElement("label");
        const chip = document.createElement("input");

        label.className = `
            duration-150
            flex items-center
            text-lg sm:text-xl
            px-3
            sm:pt-1.5 pt-0.5
            sm:pb-1 pb-0.5
            rounded-2xl bg-mist-50

            border-2 border-mist-300

            hover:bg-mist-300
            hover:border-mist-400
            hover:cursor-pointer

            has-checked:bg-indigo-700
            has-checked:border-indigo-950
            has-checked:text-white
            has-checked:drop-shadow-md
            has-checked:drop-shadow-mist-900/50

            has-focus-visible:ring-2
            has-focus-visible:ring-orange-600
        `;

        label.textContent = valueLabel(optionGroup.name, option);

        chip.id = option;
        chip.className = "sr-only";
        chip.type = "radio";
        chip.name = optionGroup.name;
        chip.value = option;

        chip.addEventListener("click", () => {
            if (lastChecked === chip.value) {
                chip.checked = false;
                lastChecked = null;
            } else {
                lastChecked = chip.value;
            }
        });

        optionDiv.append(label);
        label.append(chip);
    });

    form.addEventListener("reset", () => {
        lastChecked = null;
    });

    return fieldset;
}
