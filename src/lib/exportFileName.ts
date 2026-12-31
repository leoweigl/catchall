export function exportFileName(exportedAt: number): string {
    const date = new Date(exportedAt);

    return `catchall-${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}.json`;
}
