export function navButton(): HTMLAnchorElement {
    const navButton = document.createElement("a");
    navButton.className = `
        button
        sm:rounded-2xl rounded-xl
        sm:px-4 px-2
        sm:py-1 py-0.5
        text-mist-700 sm:text-lg text-base
        border-transparent
        focus-visible:focus-ring

        hover:bg-mist-300
        hover:text-mist-950
        hover:border-mist-400
        hover:cursor-pointer

        aria-[current=page]:bg-accent-50
        aria-[current=page]:text-accent-900
        aria-[current=page]:border-accent-900
        aria-[current=page]:pointer-events-none
        aria-[current=page]:focus-visible:border-transparent
    `;

    return navButton;
}
