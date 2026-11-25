export function reviewButton(): HTMLButtonElement {
    const button = document.createElement("button");
    button.className = "text-orange-900 bg-orange-50 active:scale-98 rounded-2xl border-2 border-orange-700 pb-2 pt-1.5 duration-75 flex items-center hover:text-orange-100 hover:bg-orange-950 hover:cursor-pointer focus-visible:ring-2 focus-visible:ring-indigo-700 focus-visible:outline-none flex items-center w-24 font-semibold justify-center";
    return button;
}