export function hamburgerButton(): HTMLButtonElement {
    const hamburger = document.createElement("button");
    hamburger.textContent = "☰";
    hamburger.ariaLabel = "Menu"
    hamburger.className = `
        text-3xl mt-0.5
        px-2 py-0.5 rounded-lg sm:rounded-xl
        text-mist-950
        border-2 border-transparent
        focus-visible:ring-2 focus-visible:ring-indigo-700 focus-visible:outline-none
        hover:bg-mist-300 hover:cursor-pointer hover:border-mist-400
        duration-150
    `;
    return hamburger;
}