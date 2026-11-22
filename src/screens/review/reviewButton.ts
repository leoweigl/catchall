export function reviewButton(): HTMLButtonElement {
    const button = document.createElement("button");

    button.className = "rounded-2xl bg-mist-200 px-3 py-1 sr-only"

    return button;
}