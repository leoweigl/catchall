export function listHeading(optionText: string) {
    const heading = document.createElement("h3");
    heading.textContent = optionText;
    heading.className = `
        sm:text-2xl sm:font-bold
        text-xl font-semibold
        text-center
        sm:py-2
        py-1
        drop-shadow-md
        border-2 border-indigo-800
        rounded-xl
        bg-white
        hover:bg-indigo-50 duration-150
    `;
    return heading;
}
