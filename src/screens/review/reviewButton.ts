export function reviewButton(): HTMLButtonElement {
    const button = document.createElement("button");
    button.type = "button";
    button.className =
        "text-orange-900 bg-orange-50 active:scale-98 border-2 border-orange-900 rounded-2xl py-2.5 duration-75 items-center hover:text-white hover:bg-orange-900 hover:cursor-pointer focus-visible:ring-2 focus-visible:ring-indigo-700 focus-visible:outline-none flex w-24 font-semibold justify-center";
    return button;
}
