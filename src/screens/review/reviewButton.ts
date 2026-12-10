export function reviewButton(): HTMLButtonElement {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `
        text-lg sm:text-2xl
        text-orange-900
        bg-orange-50
        active:scale-98
        border-2 border-orange-900
        rounded-2xl
        sm:py-6 py-2
        sm:w-56 w-44
        duration-75
        drop-shadow-md drop-shadow-orange-950/25
        hover:text-white
        hover:bg-orange-900
        hover:cursor-pointer
        focus-visible:ring-2 focus-visible:ring-indigo-700 focus-visible:outline-none
        flex items-center justify-center
        font-semibold
    `;

    return button;
}
