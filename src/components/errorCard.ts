export function errorCard(text: string): HTMLDivElement {
    const errorCard = document.createElement("div");
    errorCard.className = `
        flex items-center
        sm:text-xl text-lg
        font-semibold
        border-2 rounded-xl
        px-3 sm:px-4
        py-1 sm:py-2
        bg-rose-50
        text-rose-900
    `;
    errorCard.textContent = text;

    return errorCard;
}
