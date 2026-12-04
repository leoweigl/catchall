export function header(): HTMLElement {
    const header = document.createElement("header");
    header.className = `
        flex justify-between items-center
        py-2 mt-2
        border-b-2 border-mist-600
    `;

    const heading = document.createElement("h1");
    heading.textContent = "catchall";
    heading.className = "text-3xl md:text-4xl font-bold";

    header.append(heading);

    return header;
}