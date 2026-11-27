import { screenHeading } from "../screenHeading";

export function deskScreen(): HTMLDivElement {
    const deskScreen = document.createElement("div");
    deskScreen.className = "flex flex-wrap gap-2";

    const deskHeading = screenHeading();
    deskHeading.textContent = "Desk";

    

    deskScreen.append(deskHeading);

    return deskScreen;
}