export function reviewButton(): HTMLButtonElement {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `
        button
        text-lg sm:text-2xl
        text-mist-900
        bg-mist-100
        border-mist-400
        sm:rounded-3xl
        rounded-2xl
        sm:py-4 py-3
        sm:w-56 w-28
        focus-visible:focus-ring
        hover:bg-accent-50
        hover:border-accent-700
        hover:text-mist-950
        hover:scale-103
        hover:cursor-pointer
    `;

    return button;
}
