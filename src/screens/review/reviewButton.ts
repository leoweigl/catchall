export function reviewButton(): HTMLButtonElement {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `
        text-lg sm:text-2xl
        text-mist-800
        bg-mist-100
        active:scale-98
        border-2 border-mist-300
        sm:rounded-3xl
        rounded-2xl
        sm:py-4 py-3
        sm:w-56 w-28
        duration-150
        
        hover:text-white
        hover:bg-indigo-700
        hover:border-indigo-700
        hover:drop-shadow-sm
        hover:drop-shadow-black/75
        hover:cursor-pointer
        focus-visible:ring-2 focus-visible:ring-indigo-700 focus-visible:outline-none
        flex items-center justify-center
        font-semibold
    `;

    return button;
}
