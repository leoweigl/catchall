import { ARCHIVE_ROUTE } from "../../data/routes";
import { uiTexts } from "../../data/uiTexts";

export function archiveLink(): HTMLAnchorElement {
    const archive = document.createElement("a");
    archive.className = "menu-item";

    archive.href = ARCHIVE_ROUTE.hash;
    archive.textContent = uiTexts.nav[ARCHIVE_ROUTE.textKey];

    return archive;
}
