import { ConcurrentCrawler } from "./crawl";
import { printReport } from "./report";

async function CrawlSiteAsync(baseURL: string, concurrencyLimit: number = 1) {
    const crawler = new ConcurrentCrawler(baseURL, concurrencyLimit);
    return await crawler.crawl();;
}

async function main() {
    const args = process.argv.slice(2);
    if (args.length < 1) {
        console.error("No URL provided");
        process.exit(1);
    } else if (args.length > 2) {
        console.error("Only 1 URL expected and an optional integer for concurrency limit");
        process.exit(1);
    }

    let concurrencyLimit = 1;
    if (args[1]) {
        let arg = Number(args[1]);
        if (isNaN(arg)) {
            console.log("Second argument should be an integer");
            return;
        } else {
            concurrencyLimit = Math.floor(arg);
        }
    }

    console.log(`Crawl starting from ${args[0]}`);
    const pages = await CrawlSiteAsync(args[0], concurrencyLimit);
    printReport(args[0], pages);
}

main();