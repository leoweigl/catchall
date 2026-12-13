import { uiTexts } from "../data/uiTexts";
import menuIcon from "../assets/menu.svg?raw";

export function hamburgerButton(): HTMLButtonElement {
    const hamburger = document.createElement("button");
    hamburger.innerHTML = menuIcon;
    hamburger.ariaLabel = uiTexts.app.menu;
    hamburger.className = `
        size-9 sm:size-10
        flex items-center justify-center
        *:size-7 sm:*:size-8
        -ml-2
        mt-1
        rounded-lg sm:rounded-xl
        text-mist-950
        border-2 border-transparent
        focus-visible:ring-2 focus-visible:ring-indigo-700 focus-visible:outline-none
        hover:bg-mist-300
        hover:cursor-pointer
        hover:border-mist-400
        duration-150
        active:scale-97
    `;
    return hamburger;
}
