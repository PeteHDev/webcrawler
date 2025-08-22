import { JSDOM } from 'jsdom';
import pLimit, { LimitFunction } from 'p-limit';

export class ConcurrentCrawler {
    baseURL: string;
    pages: Record<string, number>;
    limit: LimitFunction;

    constructor(baseURL: string, maxConcurrency: number = 1) {
        this.baseURL = baseURL;
        this.pages = {};
        this.limit = pLimit(maxConcurrency);
    }

    private addPageVisit(normalizedURL: string): boolean {
        if (normalizedURL in this.pages) {
            this.pages[normalizedURL]++;
            return false;
        } else {
            this.pages[normalizedURL] = 1;
            return true;
        }
    }

    private async getHTML(url: string): Promise<string> {
        return await this.limit(async () => {
            try {
                const res = await fetch(url);
                if (!res.ok) {
                    throw new Error(`Error in HTTP response: ${res.status} - ${res.statusText}`);
                } else if (!res.headers.get("Content-Type")?.includes("text/html")) {
                    throw new Error("[---Response is not text/html---]");
                }
                return res.text();
            } catch (err) {
                throw new Error(`${(err as Error).message}`);
            }
        });
    }

    private async crawlPage(currentURL: string): Promise<void> {
        if (!onSameDomain(this.baseURL, currentURL)) {
            console.error(`Domain of ${currentURL} differs from that of ${this.baseURL}`);
            return;
        }

        const normalCurrentURL = normalizeURL(currentURL);
        if (!this.addPageVisit(normalCurrentURL)) return;

        console.log(`Crawling through "${currentURL}"...`);
        let currentPage = "";
        try {
            currentPage = await this.getHTML(currentURL);
        } catch(err) {
            console.error(`${(err as Error).message} ${currentURL}`);
            return;
        }

        const links = getURLsFromHTML(currentPage, this.baseURL);
        const promises = [];
        for (let i = 0; i < links.length; i++) {
            promises.push(this.crawlPage(links[i]));
        }

        await Promise.all(promises);
    }

    async crawl(): Promise<Record<string, number>> {
        await this.crawlPage(this.baseURL);
        return this.pages;
    }
};

export function normalizeURL(url: string): string {
    const urlObj = new URL(url);
    const normal = urlObj.hostname + urlObj.pathname;
    return normal.replace(/\/$/, "");
}

export function getURLsFromHTML(html: string, baseURL: string): string[] {
    const dom = new JSDOM(html, { url: baseURL });
    const anchorsList = dom.window.document.querySelectorAll('a');
    const anchorsArray = [];
    for (let i = 0; i < anchorsList.length; i++) {
        if (onSameDomain(baseURL, anchorsList[i].href)) {
            anchorsArray.push(anchorsList[i].href);
        }
    }
    return anchorsArray;
}

function onSameDomain(url1: string, url2: string): boolean {
    const urlObj1 = new URL(url1);
    const urlObj2 = new URL(url2);
    return urlObj1.host === urlObj2.host;
}
