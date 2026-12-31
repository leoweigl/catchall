export function toastSpace() {
    const toastSpace = document.createElement("div");
    const toastText = document.createElement("span");
    toastSpace.className = `
        border-2
        duration-100
        ease-linear
        text-xl
        font-semibold
        flex justify-center
        rounded-xl
        px-3
        py-1
        opacity-0
        invisible
        fixed bottom-4 inset-x-4 mx-auto w-fit
    `;
    toastSpace.id = "toastSpace";
    toastText.id = "toastText";
    toastSpace.role = "status";
    toastSpace.append(toastText);
    return toastSpace;
}
