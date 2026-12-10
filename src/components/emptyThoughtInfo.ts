export function emptyThoughtInfo(text: string): HTMLDivElement {
    const container = document.createElement("div");
    container.className = "flex flex-col items-center";

    const emptyText = document.createElement("p");
    emptyText.className = `
        bg-mist-300 rounded-xl
        px-3 py-1
        font-semibold text-mist-700
    `;
    emptyText.textContent = text;
    container.append(emptyText);

    return container;
}
