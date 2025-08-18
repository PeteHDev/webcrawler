import { expect, test } from 'vitest';
import { getURLsFromHTML, normalizeURL } from './crawl';

test("Normalized https://blog.boot.dev/path/ equals blog.boot.dev/path", () => {
    expect(normalizeURL("https://blog.boot.dev/path/")).toBe("blog.boot.dev/path");
});

test("Normalized https://blog.boot.dev/path equals blog.boot.dev/path", () => {
    expect(normalizeURL("https://blog.boot.dev/path")).toBe("blog.boot.dev/path");
});

test("Normalized http://blog.boot.dev/path/ equals blog.boot.dev/path", () => {
    expect(normalizeURL("http://blog.boot.dev/path/")).toBe("blog.boot.dev/path");
});

test("Normalized http://blog.boot.dev/path equals blog.boot.dev/path", () => {
    expect(normalizeURL("http://blog.boot.dev/path")).toBe("blog.boot.dev/path");
});

test("Normalized https://blog.boot.dev/path/to/page equals blog.boot.dev/path/to/page", () => {
    expect(normalizeURL("https://blog.boot.dev/path/to/page")).toBe("blog.boot.dev/path/to/page");
});

test("Normalized http://blog.boot.dev equals blog.boot.dev", () => {
    expect(normalizeURL("http://blog.boot.dev")).toBe("blog.boot.dev");
});

test("normalizeURL(): blog.boot.dev/path throws an error", () => {
    expect(() => normalizeURL("blog.boot.dev/path")).toThrow();
});

test("blog.boot.dev throws an error", () => {
    expect(() => normalizeURL("blog.boot.dev")).toThrow();
});

test("getURLsFromHTML(): absolute path stays absolute", () => {
    const html = 
`<html>
  <body>
    <a href="https://blog.boot.dev"><span>Go to Boot.dev</span></a>
  </body>
</html>
`;
    expect(getURLsFromHTML(html, "https://blog.boot.dev")).toStrictEqual(["https://blog.boot.dev/"]);
});

test("getURLsFromHTML(): relative path becomes absolute", () => {
    const html = 
`<html>
  <body>
    <a href="https://blog.boot.dev"><span>Go to Boot.dev</span></a>
    <a href="/abc.txt"><span>Go to Boot.dev</span></a>
  </body>
</html>
`;
    expect(getURLsFromHTML(html, "https://blog.boot.dev")).toStrictEqual([
        "https://blog.boot.dev/",
        "https://blog.boot.dev/abc.txt"
    ]);
});

test("getURLsFromHTML(): every anchor tag included", () => {
    const html = 
`<html>
  <body>
    <a href="https://blog.boot.dev"><span>Go to Boot.dev</span></a>
    <a href="/abc.txt"><span>Go to Boot.dev</span></a>
    <a href="/def.txt"><span>Go to Boot.dev</span></a>
    <a href="/ghi.txt"><span>Go to Boot.dev</span></a>
    <a href="/jkl.txt"><span>Go to Boot.dev</span></a>
    <a href="/mno.txt"><span>Go to Boot.dev</span></a>
    <a href="/pqr.txt"><span>Go to Boot.dev</span></a>
    <a href="/stu.txt"><span>Go to Boot.dev</span></a>
    <a href="/vwx.txt"><span>Go to Boot.dev</span></a>
    <a href="/yz.txt"><span>Go to Boot.dev</span></a>
  </body>
</html>
`;
    expect(getURLsFromHTML(html, "https://blog.boot.dev")).toStrictEqual([
        "https://blog.boot.dev/",
        "https://blog.boot.dev/abc.txt",
        "https://blog.boot.dev/def.txt",
        "https://blog.boot.dev/ghi.txt",
        "https://blog.boot.dev/jkl.txt",
        "https://blog.boot.dev/mno.txt",
        "https://blog.boot.dev/pqr.txt",
        "https://blog.boot.dev/stu.txt",
        "https://blog.boot.dev/vwx.txt",
        "https://blog.boot.dev/yz.txt"
    ]);
});
