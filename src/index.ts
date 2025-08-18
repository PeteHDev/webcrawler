import { getHTML } from "./crawl";

async function main() {
    const args = process.argv.slice(2);
    if (args.length < 1) {
        console.error("No URL provided");
        process.exit(1);
    } else if (args.length > 1) {
        console.error("Only 1 URL expected");
        process.exit(1);
    }
    console.log(`Crawl starting from ${args[0]}`);
    await getHTML(args[0]);
}

main();