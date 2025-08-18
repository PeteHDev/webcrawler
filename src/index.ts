import { getURLsFromHTML } from "./crawl";

const html = 
`<html>
  <body>
    <a href="https://blog.boot.dev"><span>Go to Boot.dev</span></a>
  </body>
</html>
`;

console.log(getURLsFromHTML(html, "https://blog.boot.dev"));