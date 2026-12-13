export function screenHeading(title: string): HTMLHeadingElement {
    const heading = document.createElement("h2");
    heading.className = "text-2xl sm:text-3xl font-bold";
    heading.textContent = title;

    return heading;
}
