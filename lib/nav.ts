import fs from "fs";
import path from "path";

// The menu on every page is content/nav.html. Its styles are in app/globals.css and its behaviour in components/NavFx.tsx.
// current marks the link for the part of the site you're in, such as "/learn".
export function nav(current?: string): string {
  const html = fs.readFileSync(path.join(process.cwd(), "content", "nav.html"), "utf8");
  return current ? html.split(`href="${current}"`).join(`href="${current}" aria-current="true"`) : html;
}

// Fills in the shared menu and footer (content/footer.html).
export const withNav = (html: string, current?: string) =>
  html
    .replace("<!--NAV-->", () => nav(current))
    .replace("<!--FOOTER-->", () => fs.readFileSync(path.join(process.cwd(), "content", "footer.html"), "utf8"));
