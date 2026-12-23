export function reviewButton(): HTMLButtonElement {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `
        button
        text-lg sm:text-2xl
        text-mist-800
        bg-mist-100
        border-mist-300
        sm:rounded-3xl
        rounded-2xl
        sm:py-4 py-3
        sm:w-56 w-28
        focus-visible:focus-ring

        hover:bg-mist-200
        hover:border-mist-400
        hover:drop-shadow-sm
        hover:drop-shadow-black/50
        hover:cursor-pointer
    `;

    return button;
}
