import { screenHeading } from "../screenHeading";
import { captureForm } from "./captureForm";

export function captureScreen(): HTMLDivElement {
    const captureContainer = document.createElement("div");
    captureContainer.className = "flex flex-col gap-2";

    const captureHeader = screenHeading();
    captureHeader.textContent = "Capture Thoughts";

    captureContainer.append(captureHeader);
    captureContainer.append(captureForm());

    return captureContainer;
}
