export function navContainer(): HTMLElement {
    const navContainer = document.createElement("nav");
    navContainer.className = `
        flex gap-1 items-center justify-center md:gap-2 sm:ml-0 -ml-2
    `;

    return navContainer;
}
