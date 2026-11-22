import { optionGroupList } from "../data/optionGroup";
import type { Thought } from "../types";

export function optionChips(thought: Thought): HTMLDivElement {
  const chips = document.createElement("div");
  chips.className = "flex gap-2"

  optionGroupList.forEach(oG => {
    const chipText = oG.optionValues.find(oV => oV.value === thought[oG.name])?.text;

    if (chipText !== undefined) {
      const chip = document.createElement("span");
      chip.className = "font-semibold bg-orange-200 text-orange-900 rounded-2xl px-3"
      chip.textContent = chipText;
      chips.append(chip);
    }

  });

  return chips;
}