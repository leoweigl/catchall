import { hamburgerButton } from "./hamburgerButton";
import { popoverMenu } from "./popoverMenu";

export function header(): HTMLElement {
    const header = document.createElement("header");
    header.className = `
        flex justify-between items-center
        py-2 mt-2
        border-b-2 border-mist-600
    `;

    const leftHeadContainer = document.createElement("div");
    leftHeadContainer.className = `
        flex items-center gap-2
    `;

    const heading = document.createElement("h1");
    heading.textContent = "catchall";
    heading.className = "text-3xl sm:text-4xl font-bold";

    const hamburgerMenuButton = hamburgerButton();
    const popover = popoverMenu();

    hamburgerMenuButton.popoverTargetElement = popover;

    leftHeadContainer.append(hamburgerMenuButton, heading);
    header.append(leftHeadContainer, popover);

    return header;
}