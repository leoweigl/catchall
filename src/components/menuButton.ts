export function menuButton(): HTMLAnchorElement {
    const menuButton = document.createElement("a");
    menuButton.className = `
        flex justify-center items-center
        rounded-md
        text-mist-700 text-lg text-justify
        font-semibold
        h-6
        w-32
        focus-visible:focus-ring
        hover:bg-mist-300 hover:text-black hover:cursor-pointer
        active:scale-98
        duration-150
    `;

    return menuButton;
}
