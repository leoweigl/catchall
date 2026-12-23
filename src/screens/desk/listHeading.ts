import openList from "../../assets/openList.svg?raw";

export function listHeading(optionText: string) {
    const headingContainer = document.createElement("button");
    headingContainer.type = "button";
    headingContainer.ariaExpanded = "true";
    headingContainer.className = `
        group
        grid
        grid-cols-[1.5rem_1fr_1.5rem]
        items-center
        sm:py-2
        py-1 px-2
        drop-shadow-md
        border-2 border-accent-700
        rounded-2xl
        bg-white
        hover:bg-accent-50
        hover:cursor-pointer
        focus-visible:focus-ring
        duration-300
        active:scale-98
    `;

    const heading = document.createElement("span");
    heading.textContent = optionText;
    heading.className = `
        col-start-2
        sm:text-2xl sm:font-bold
        text-xl font-semibold
        text-center
    `;

    const listSymbol = document.createElement("span");
    listSymbol.innerHTML = openList;
    listSymbol.className = `
        group-aria-expanded:rotate-180
        flex
        transition-transform
        duration-300
    `;

    headingContainer.append(heading, listSymbol);

    return headingContainer;
}
