import { URGENCY, WEIGHT } from "../../data/optionGroup";
import { filterByDecision } from "../../lib/filterByDecision";
import { filterUnclosedThoughts } from "../../lib/filterUnclosedThoughts";
import { loadThoughts } from "../../storage/loadThoughts";
import { screenHeading } from "../screenHeading";

export function deskScreen(): HTMLDivElement {
    const deskScreen = document.createElement("div");
    deskScreen.className = "flex flex-col gap-2";

    const deskHeading = screenHeading();
    deskHeading.textContent = "Desk";

    deskScreen.append(deskHeading);

    const thoughts = loadThoughts();

    const doContainer = document.createElement("section");
    doContainer.className = `
        flex flex-col gap-2
        px-4 py-2
        
    `;
    const doList = document.createElement("ul");
    doList.className = `
        flex flex-col gap-2
        mb-2
    `;

    const doHeading = document.createElement("h3");
    doHeading.className = `
        text-lg font-semibold
        rounded-xl
    `;

    doHeading.textContent = "To Do";
    doContainer.append(doHeading);
    doContainer.append(doList);

    const doThoughts = filterUnclosedThoughts(filterByDecision(thoughts, "do"));

    doThoughts.forEach(t => {
        const entry = document.createElement("li");
        
        const text = document.createElement("div");
        text.className = `
            flex flex-col
        `;

        const title = document.createElement("span");
        title.textContent = `${t.text}`;

        const subtitle = document.createElement("div");
        subtitle.className = ``;
        
        const urgency = URGENCY.optionValues.find(v => v.value === t.urgency)?.text;
        if (urgency !== undefined) {
            subtitle.textContent = urgency;
        }
        
        const weight = WEIGHT.optionValues.find(v => v.value === t.weight)?.text;
        if (weight !== undefined) {
            subtitle.textContent += weight;
        }
        
        entry.className = `
            rounded-xl bg-orange-50
            shadow-sm
            flex justify-between items-center
            px-4 py-2
        `;

        title.className = `
            flex-1 font-semibold
        `;

        const button = document.createElement("button");
        button.textContent = "";
        button.className = `
            size-6 rounded-xl
            border-2 border-indigo-800
            bg-indigo-50
            shrink-0
            hover:bg-indigo-200 hover:cursor-pointer
            active:scale-98 duration-75
        `;
        text.append(title, subtitle);
        entry.append(text, button);
        doList.append(entry);
    });

    deskScreen.append(doContainer);

    return deskScreen;
}