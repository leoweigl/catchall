import { uiTexts } from "../data/uiTexts";
import { hamburgerButton } from "./menu/hamburgerButton";
import { popoverMenu } from "./menu/popoverMenu";

export function header(onImport: () => void): HTMLElement {
    const header = document.createElement("header");
    header.className = `
        flex flex-col sm:flex-row justify-between items-start sm:items-center
        pb-3 sm:pb-2
        pt-1
        gap-1
        mt-2
        border-b-2 border-mist-600
    `;

    const leftHeadContainer = document.createElement("div");
    leftHeadContainer.className = `
        flex items-center gap-2
    `;

    const heading = document.createElement("h1");
    heading.textContent = uiTexts.app.title;
    heading.className = "text-3xl sm:text-4xl font-bold";

    const hamburgerMenuButton = hamburgerButton();
    const popover = popoverMenu(onImport);

    hamburgerMenuButton.popoverTargetElement = popover;

    leftHeadContainer.append(hamburgerMenuButton, heading);
    header.append(leftHeadContainer, popover);

    return header;
}
