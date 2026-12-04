export function navButton(): HTMLAnchorElement {
    const navButton = document.createElement("a");
    navButton.className = `
        flex justify-center items-center
        font-semibold
        px-2 py-1 rounded-lg md:px-4 sm:rounded-xl
        text-mist-700 sm:text-lg text-base
        border-2 border-transparent
        focus-visible:ring-2 focus-visible:ring-indigo-700 focus-visible:outline-none
        hover:bg-mist-300 hover:text-mist-950 hover:cursor-pointer hover:border-mist-400
        duration-150
        aria-[current=page]:text-orange-900
        aria-[current=page]:bg-orange-50
        aria-[current=page]:pointer-events-none
    `;

    return navButton;
}

