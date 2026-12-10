export function navButton(): HTMLAnchorElement {
    const navButton = document.createElement("a");
    navButton.className = `
        flex justify-center items-center
        font-semibold
        px-2 py-0.5 rounded-lg sm:px-4 sm:py-1 sm:rounded-xl
        text-mist-700 sm:text-lg text-base
        border-2 border-transparent
        focus-visible:ring-2 focus-visible:ring-indigo-700 focus-visible:outline-none
        hover:bg-mist-300
        hover:text-mist-950
        hover:cursor-pointer
        hover:border-mist-400
        hover:drop-shadow-sm
        drop-shadow-mist-300/50
        duration-150
        active:scale-97
        aria-[current=page]:text-orange-900
        aria-[current=page]:bg-orange-50
        aria-[current=page]:pointer-events-none
        aria-[current=page]:drop-shadow-sm
        aria-[current=page]:drop-shadow-mist-500/50
    `;

    return navButton;
}
