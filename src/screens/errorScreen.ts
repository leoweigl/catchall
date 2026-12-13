import { screenHeading } from "./screenHeading";

export function errorScreen(text: string): HTMLDivElement {
    const error = document.createElement("div");
    error.className = "flex items-center justify-center gap-2";

    const errorHeading = screenHeading(text);
    errorHeading.classList.add(
        "text-rose-900",
        "rounded-3xl",
        "p-4",
        "bg-rose-50",
        "border-rose-900",
        "border-2",
    );

    error.append(errorHeading);

    return error;
}
