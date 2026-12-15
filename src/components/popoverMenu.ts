import { ARCHIVE_ROUTE } from "../data/routes";
import { uiTexts } from "../data/uiTexts";
import { menuButton } from "./menuButton";

export function popoverMenu(): HTMLElement {
    const popover = document.createElement("nav");
    popover.className = `
        open:flex items-center flex-col gap-1
        bg-mist-50 opacity-95
        px-1 py-1
        rounded-xl
        shadow-md shadow-mist-700
        border-2 border-mist-700
        inset-auto
        [position-area:bottom_span-right]
        mt-1
    `;
    popover.popover = "auto";

    const archive = menuButton();
    archive.href = ARCHIVE_ROUTE.hash;
    archive.textContent = uiTexts.nav[ARCHIVE_ROUTE.textKey];

    popover.append(archive);

    popover.addEventListener("click", () => popover.hidePopover());

    return popover;
}
