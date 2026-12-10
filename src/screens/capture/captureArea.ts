export function captureArea(): HTMLLabelElement {
    const label = document.createElement("label");
    const captureArea = document.createElement("textarea");
    const span = document.createElement("span");

    captureArea.id = "captureArea";
    captureArea.name = "thought";
    captureArea.placeholder = "what's on your mind?";
    captureArea.className = `
        resize-none
        shadow-md shadow-mist-300
        font-semibold text-slate-900 text-lg md:text-xl
        bg-orange-50 rounded-xl
        p-4 w-full h-40 overflow-auto
    `;

    span.textContent = "Your thoughts";
    span.className = "sr-only";

    label.append(captureArea);
    label.append(span);

    return label;
}
