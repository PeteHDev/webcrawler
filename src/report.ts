export function printReport(baseURL: string, pages: Record<string, number>) {
    const entries = Object.entries(pages);
    entries.sort((a, b) => b[1] - a[1]);

    console.log();
    console.log("==============================");
    console.log(`REPORT for ${baseURL}`);
    console.log("==============================");
    console.log();

    entries.forEach((entry: [string, number]) => {
        console.log(`Found ${entry[1]} internal links to ${entry[0]}`);
    });
}