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
