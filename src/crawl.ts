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
        if (onSameDomain(baseURL, anchorsList[i].href)) {
            anchorsArray.push(anchorsList[i].href);
        }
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
            console.error("[---Response is not text/html---]");
            return;
        }
        return res.text();
    } catch(err) {
        if (err instanceof Error) {
            console.error(err.message);
        } else {
            console.error("[---Unexpected exception---]");
        }
        return;
    }
}

export async function crawlPage(baseURL: string, currentURL: string, pages: Record<string, number> = {}) {
    if (!onSameDomain(baseURL, currentURL)) {
        return pages;
    }

    const normalCurrentURL = normalizeURL(currentURL);
    if (normalCurrentURL in pages) {
        pages[normalCurrentURL]++;
        return pages;
    } else {
        pages[normalCurrentURL] = 1;
    }

    console.log(`Crawling through ${currentURL}...`);
    const currentPage = await getHTML(currentURL);
    if (!currentPage) {
        console.error(`[---${currentURL} responded with no html---]`);
        return pages;
    }

    const links = getURLsFromHTML(currentPage, baseURL);
    for (let i = 0; i < links.length; i++) {
        const updatedPages = await crawlPage(baseURL, links[i], pages);
        if (updatedPages) {
            pages = updatedPages;
        }
    }

    return pages;
}

function onSameDomain(url1: string, url2: string): boolean {
    const urlObj1 = new URL(url1);
    const urlObj2 = new URL(url2);
    return urlObj1.host === urlObj2.host;
}
