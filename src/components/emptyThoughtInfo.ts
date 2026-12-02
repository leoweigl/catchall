export function emptyThoughtInfo(text: string): HTMLDivElement {
    const container = document.createElement("div");
    container.className = "flex flex-col items-center";

    const emptyText = document.createElement("p");
    emptyText.className = "bg-mist-300 text-mist-700 px-3 py-1 rounded-xl font-semibold"
    emptyText.textContent = text;
    container.append(emptyText);

    return container;
}