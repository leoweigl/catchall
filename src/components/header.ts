export function header(): HTMLElement {
    const header = document.createElement("header");
    header.className = `
        flex justify-between items-center
        py-2 mt-2
        border-b-2 border-mist-600
    `;

    const leftHeadContainer = document.createElement("div");
    leftHeadContainer.className = `
        flex items-center gap-2
    `;

    const heading = document.createElement("h1");
    heading.textContent = "catchall";
    heading.className = "text-3xl sm:text-4xl font-bold";

    const hamburger = document.createElement("button");
    hamburger.textContent = "☰";
    hamburger.ariaLabel = "Menu"
    hamburger.className = `
        text-3xl mt-0.5
        px-2 py-0.5 rounded-xl sm:rounded-2xl
        text-mist-950
        border-2 border-transparent
        focus-visible:ring-2 focus-visible:ring-indigo-700 focus-visible:outline-none
        hover:bg-mist-300 hover:cursor-pointer hover:border-mist-400
        duration-150
    `;

    leftHeadContainer.append(hamburger);
    leftHeadContainer.append(heading);

    header.append(leftHeadContainer)

    return header;
}