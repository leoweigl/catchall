export function reviewButtonLabel(): HTMLLabelElement {
    const label = document.createElement("label");

    label.className = "duration-75 flex items-center px-3 py-1 rounded-xl bg-mist-300 shadow-sm shadow-mist-400 hover:bg-mist-400 hover:cursor-pointer has-checked:bg-mist-700 has-checked:text-mist-50 has-focus-visible:ring-2 has-focus-visible:ring-orange-600";

    return label;
}