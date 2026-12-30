// The preview website is built by Vercel; the live site is built by GitHub Pages, so it never shows any of this.
// Previews carry a PREVIEW bar, are hidden from Google, and don't open the Stripe checkout.
export const IS_PREVIEW = process.env.VERCEL === "1" || process.env.SITE_PREVIEW === "1";

export function previewLinks(html: string): string {
  return IS_PREVIEW ? html.replace(/href="https:\/\/buy\.stripe\.com\/[^"]*"/g, 'href="#checkout-preview"') : html;
}
