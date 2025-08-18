import { JSDOM } from 'jsdom';

export function normalizeURL(url: string): string {
    const urlObj = new URL(url);
    const normal = urlObj.hostname + urlObj.pathname;
    return normal.replace(/\/$/, "");
}

export function getURLsFromHTML(html: string, baseURL: string): string[] {
    const dom = new JSDOM(html, {url: baseURL});
    const anchorsList = dom.window.document.querySelectorAll('a');
    const anchorsArray = [];
    for (let i = 0; i < anchorsList.length; i++) {
        anchorsArray.push(anchorsList[i].href);
    }
    return anchorsArray;
}

export async function getHTML(url: string) {
    try {
        const res = await fetch(url);
        if (!res.ok) {
            console.error(`Error in HTTP response: ${res.status} - ${res.statusText}`);
            return;
        } else if (!res.headers.get("Content-Type")?.includes("text/html")) {
            console.error("Response is not text/html");
            return;
        }
        console.log(await res.text());
    } catch(err) {
        if (err instanceof Error) {
            console.error(err.message);
        } else {
            console.error("Unexpected exception");
        }
        return;
    }
}
