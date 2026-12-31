import { uiTexts } from "../../data/uiTexts";
import { displayError } from "../../lib/displayError";
import { displayToast } from "../../lib/displayToast";
import { loadThoughts } from "../../storage/loadThoughts";
import { saveThoughtList } from "../../storage/saveThoughtList";
import { mergeThoughts } from "../../thoughts/mergeThoughts";
import { parseImport } from "../../thoughts/parseImport";

export function importButton(onImport: () => void): HTMLButtonElement {
    const button = document.createElement("button");
    button.className = "menu-item";
    button.textContent = uiTexts.menu.import;

    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json";

    button.addEventListener("click", () => {
        input.value = "";
        input.click();
    });

    input.addEventListener("change", async () => {
        try {
            const file = input.files?.[0];
            if (file === undefined) return;

            const text = await file.text();

            const imported = parseImport(text);
            const current = loadThoughts();
            saveThoughtList(mergeThoughts(current, imported));
            onImport();

            displayToast(uiTexts.menu.imported, false);
        } catch (e) {
            displayError(e);
        }
    });

    return button;
}
