import { screenHeading } from "./screenHeading";

export function screenShell(title: string): HTMLDivElement {
    const shell = document.createElement("div");
    shell.className = "flex flex-col gap-2";

    const heading = screenHeading(title);
    shell.append(heading);

    return shell;
}
