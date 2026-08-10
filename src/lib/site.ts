/** Canonical public site origin. Only bravusgames.com exists. */
export const SITE_URL = "https://www.bravusgames.com";

export function absoluteUrl(path = ""): string {
  if (!path) return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
