export function reviewButton(): HTMLButtonElement {
    const button = document.createElement("button");

    button.className = "active:scale-98 active:text-white active:bg-mauve-500 rounded-xl bg-mauve-200 px-4 py-1 duration-75 flex items-center shadow-sm shadow-mauve-400 hover:bg-mauve-300 hover:cursor-pointer focus-visible:ring-2 focus-visible:ring-mauve-600 focus-visible:outline-none";
    return button;
}