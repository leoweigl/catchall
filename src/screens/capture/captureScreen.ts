import { uiTexts } from "../../data/uiTexts";
import { screenShell } from "../screenShell";
import { captureForm } from "./captureForm";

export function captureScreen(): HTMLDivElement {
    const capture = screenShell(uiTexts.capture.heading);
    capture.append(captureForm());
    return capture;
}
