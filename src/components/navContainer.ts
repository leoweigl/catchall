export function navContainer(): HTMLElement {
    const navContainer = document.createElement("nav");
    navContainer.className = `
        flex gap-2 items-center justify-center sm:ml-0 -ml-2
    `;

    return navContainer;
}
