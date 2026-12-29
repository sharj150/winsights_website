import fs from "fs";
import path from "path";

const read = (file: string) => fs.readFileSync(path.join(process.cwd(), "content", file), "utf8");

// Renders a static content page (HTML in content/) with its JSON-LD structured data.
// fill swaps markers in the page for generated HTML.
export function StaticPage({ html, ld, className, fill = {} }: { html: string; ld?: string; className?: string; fill?: Record<string, string> }) {
  const page = Object.entries(fill).reduce((s, [marker, value]) => s.replace(marker, () => value), read(html).replace("<!--PHONE_MENU-->", read("phone-menu.html")));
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
