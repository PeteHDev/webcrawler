export function normalizeURL(url: string): string {
    const urlObj = new URL(url);
    const normal = urlObj.hostname + urlObj.pathname;
    return normal.replace(/\/$/, "");
}