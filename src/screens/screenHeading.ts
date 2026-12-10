export function screenHeading(): HTMLHeadingElement {
    const heading = document.createElement("h2");
    heading.className = "text-2xl sm:text-3xl font-bold";
    return heading;
}
