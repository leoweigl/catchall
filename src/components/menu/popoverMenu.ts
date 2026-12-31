import { archiveLink } from "./archiveLink";
import { exportButton } from "./exportButton";
import { importButton } from "./importButton";

export function popoverMenu(onImport: () => void): HTMLElement {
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

    popover.append(archiveLink());
    popover.append(exportButton());
    popover.append(importButton(onImport));

    popover.addEventListener("click", () => popover.hidePopover());

    return popover;
}
