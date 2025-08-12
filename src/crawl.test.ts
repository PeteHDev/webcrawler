import { expect, test } from 'vitest';
import { normalizeURL } from './crawl';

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

test("blog.boot.dev/path throws an error", () => {
    expect(() => normalizeURL("blog.boot.dev/path")).toThrow();
});

test("blog.boot.dev throws an error", () => {
    expect(() => normalizeURL("blog.boot.dev")).toThrow();
});
