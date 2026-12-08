import { screenHeading } from "../screenHeading";

export function archiveScreen(): HTMLDivElement {
    const archiveContainer = document.createElement("div");
    archiveContainer.className = "flex flex-col gap-2";

    const archiveHeader = screenHeading();
    archiveHeader.textContent = "Archive";

    archiveContainer.append(archiveHeader);

    return archiveContainer;
}