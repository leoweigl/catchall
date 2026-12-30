import { ARCHIVE_ROUTE } from "../data/routes";
import { uiTexts } from "../data/uiTexts";
import { displayError } from "../lib/displayError";
import { downloadJson } from "../lib/downloadJson";
import { exportFileName } from "../lib/exportFileName";
import { toErrorMessage } from "../lib/toErrorMessage";
import { loadThoughts } from "../storage/loadThoughts";
import { buildExport } from "../thoughts/buildExport";
import { errorCard } from "./errorCard";
import { menuLink } from "./menuLink";

export function popoverMenu(): HTMLElement {
    const popover = document.createElement("nav");
    popover.className = `
        open:flex flex-col items-stretch gap-1
        bg-mist-50 opacity-95
        p-2
        rounded-2xl
        shadow-md shadow-mist-700
        border-2 border-mist-700
        inset-auto
        [position-area:bottom_span-right]
        mt-1
    `;
    popover.popover = "auto";

    const archive = menuLink();
    archive.href = ARCHIVE_ROUTE.hash;
    archive.textContent = uiTexts.nav[ARCHIVE_ROUTE.textKey];

    const exportBtn = document.createElement("button");
    exportBtn.className = "menu-item";
    exportBtn.textContent = uiTexts.menu.export;

    popover.append(archive);
    popover.append(exportBtn);

    exportBtn.addEventListener("click", () => {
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

    popover.addEventListener("click", () => popover.hidePopover());

    return popover;
}
