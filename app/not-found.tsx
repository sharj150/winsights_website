import type { Metadata } from "next";

export const metadata: Metadata = { title: { absolute: "Page not found | Winsights" }, robots: { index: false, follow: true } };

// GitHub Pages shows this for any address it can't find, including real pages typed with a "/" at the end.
const dropSlash = 'var p=location.pathname;if(p.length>1&&p.slice(-1)==="/")location.replace(p.replace(/\\/+$/,"")+location.search+location.hash)';

const css = `
.nf{min-height:100vh;background:#001470;color:#FFFFFF;padding:28px 24px 64px;font-family:var(--font-league-spartan),"League Spartan",sans-serif}
.nf>div{max-width:1152px;margin:0 auto}
.nf img{display:block;height:34px;width:auto}
.nf h1{margin:clamp(64px,13vh,140px) 0 0;font-size:clamp(40px,6vw,76px);line-height:1.02;letter-spacing:-.02em;font-weight:700;max-width:820px}
.nf p{margin:18px 0 0;font-size:clamp(18px,1.6vw,21px);line-height:1.5;color:#D9DCEB;max-width:560px}
.nf ul{list-style:none;margin:clamp(36px,6vh,60px) 0 0;padding:0;max-width:760px;border-bottom:1px solid rgba(255,255,255,.22)}
.nf li a{display:flex;flex-wrap:wrap;gap:4px 24px;justify-content:space-between;align-items:baseline;padding:20px 0;border-top:1px solid rgba(255,255,255,.22);color:#FFFFFF;text-decoration:none}
.nf li strong{font-size:23px;line-height:1.2}
.nf li span{font-size:17px;color:#D9DCEB}
.nf li a:hover strong{color:#F2A93B}
.nf a:focus-visible{outline:2px solid #F2A93B;outline-offset:4px}
`;

const links = [
  ["/#inside", "What Winsights does", "The research desk, the chats and your member portal"],
  ["/learn", "Free guides", "Markets explained in plain English, with examples"],
  ["/#membership", "Membership", "Plans, prices and the 30-day free trial"],
];

export default function NotFound() {
  return (
    <main className="nf">
      <script dangerouslySetInnerHTML={{ __html: dropSlash }} />
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div>
        <a href="/" aria-label="Winsights home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/v2/logo-mark.png" alt="" width={45} height={34} />
        </a>
        <h1>We can’t find that page.</h1>
        <p>It may have moved, or the address may have a typo. Here’s where most people were heading.</p>
        <ul>
          {links.map(([href, name, about]) => (
            <li key={href}>
              <a href={href}>
                <strong>{name}</strong>
                <span>{about}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
