import { ARCHIVE_ROUTE } from "../data/routes";
import { menuButton } from "./menuButton";

export function popoverMenu(): HTMLElement {
    const popover = document.createElement("nav");    
    popover.className = `
        open:flex items-center flex-col gap-1
        bg-mist-50 opacity-90
        px-2 py-2
        rounded-xl sm:rounded-2xl
        shadow-md shadow-mist-400
        border-2 border-mist-700
        inset-auto
        [position-area:bottom_span-right]
        mt-1
    `;
    popover.popover = "auto";

    const archive = menuButton();
    archive.href = ARCHIVE_ROUTE.hash;
    archive.textContent = ARCHIVE_ROUTE.text;

    popover.append(archive);

    popover.addEventListener("click", () => popover.hidePopover());

    return popover;
}