import { screenHeading } from "./screenHeading";

export function errorScreen(text: string): HTMLDivElement {
    const errorScreen = document.createElement("div");
    errorScreen.className = "flex items-center justify-center gap-2";

    const errorHeading = screenHeading();
    errorHeading.textContent = text;
    errorHeading.classList.add(
        "text-rose-900",
        "rounded-3xl",
        "p-4",
        "bg-rose-50",
        "border-rose-900",
        "border-2",
    );

    errorScreen.append(errorHeading);

    return errorScreen;
}
