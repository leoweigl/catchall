import { uiTexts } from "../data/uiTexts";
export function dropItButton(): HTMLInputElement {
    const dropItButton = document.createElement("input");
    dropItButton.id = "dropItButton";
    dropItButton.type = "submit";
    dropItButton.value = uiTexts.capture.submit;
    dropItButton.className = `
        mt-3
        text-xl sm:text-2xl font-semibold
        text-white text-center
        bg-orange-600 rounded-xl
        hover:bg-orange-700
        hover:cursor-pointer
        focus-visible:focus-ring
        py-2
        shadow-md shadow-mist-400
        active:scale-98
        duration-75
    `;

    return dropItButton;
}
