import { uiTexts } from "../../data/uiTexts";
import { displayError } from "../../lib/displayError";
import { downloadJson } from "../../lib/downloadJson";
import { exportFileName } from "../../lib/exportFileName";
import { loadThoughts } from "../../storage/loadThoughts";
import { buildExport } from "../../thoughts/buildExport";

export function exportButton(): HTMLButtonElement {
    const button = document.createElement("button");
    button.className = "menu-item";
    button.textContent = uiTexts.menu.export;

    button.addEventListener("click", () => {
        try {
            const date = Date.now();
            downloadJson(
                buildExport(date, loadThoughts()),
                exportFileName(date),
            );
        } catch (e) {
            displayError(e);
        }
    });

    return button;
}
