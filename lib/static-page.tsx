import fs from "fs";
import path from "path";
import { withNav } from "./nav";

const read = (file: string) => fs.readFileSync(path.join(process.cwd(), "content", file), "utf8");

// Renders a static content page (HTML in content/) with its JSON-LD structured data.
// fill swaps markers in the page for generated HTML. current is the menu link to mark, such as "/learn".
export function StaticPage({ html, ld, className, fill = {}, current }: { html: string; ld?: string; className?: string; fill?: Record<string, string>; current?: string }) {
  const page = Object.entries(fill).reduce((s, [marker, value]) => s.replace(marker, () => value), withNav(read(html), current));
  const items = ld ? (JSON.parse(read(ld)) as object[]) : [];
  return (
    <>
      {items.map((item, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, "\\u003c") }}
        />
      ))}
      <main className={className} dangerouslySetInnerHTML={{ __html: page }} />
    </>
  );
}
