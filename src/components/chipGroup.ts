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
        gap-2 sm:gap-3
    `;

    fieldset.append(optionTitle);
    fieldset.append(optionDiv);

    optionGroup.optionValues.forEach((option) => {
        const label = document.createElement("label");
        const chip = document.createElement("input");

        label.className = `
            duration-75
            flex items-center
            text-lg sm:text-xl
            sm:px-3 px-2
            sm:pt-1 pt-0.5
            pb-0.5
            sm:rounded-xl rounded-lg bg-mist-300
            drop-shadow-sm drop-shadow-mist-500
            hover:bg-mist-400
            hover:cursor-pointer
            has-checked:bg-mist-700
            has-checked:text-mist-50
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
