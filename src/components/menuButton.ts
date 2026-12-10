export function menuButton(): HTMLAnchorElement {
    const menuButton = document.createElement("a");
    menuButton.className = `
        flex justify-center items-center
        font-semibold
        rounded-md sm:rounded-lg
        text-mist-600 sm:text-xl text-lg
        w-32
        focus-visible:ring-2 focus-visible:ring-indigo-700 focus-visible:outline-none
        hover:bg-mist-300 hover:text-mist-950 hover:cursor-pointer
        active:scale-98
        duration-150
    `;

    return menuButton;
}
