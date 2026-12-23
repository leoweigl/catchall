import { uiTexts } from "../../data/uiTexts";
export function captureArea(): HTMLLabelElement {
    const label = document.createElement("label");
    const captureArea = document.createElement("textarea");
    const span = document.createElement("span");

    captureArea.id = "captureArea";
    captureArea.name = "thought";
    captureArea.placeholder = uiTexts.capture.placeholder;
    captureArea.className = `
        resize-none
        drop-shadow-md drop-shadow-mist-400
        font-semibold text-slate-900 text-lg md:text-xl
        bg-orange-50 rounded-xl
        p-4 w-full overflow-auto
        h-32 sm:h-40
        focus-visible:focus-ring
    `;

    span.textContent = uiTexts.capture.inputLabel;
    span.className = "sr-only";

    label.append(captureArea);
    label.append(span);

    return label;
}
