export function screenHeading(): HTMLHeadingElement {
    const heading = document.createElement("h2");
    heading.className = "text-xl md:text-2xl font-bold"
    return heading;
}