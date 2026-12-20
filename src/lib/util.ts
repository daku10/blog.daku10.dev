/**
 * The `aria-current` value for a navigation link: "page" on the page itself,
 * "true" on a page under it, and nothing elsewhere.
 * A static build gives paths such as `/about.html`, so `.html` is ignored.
 */
export function ariaCurrent(
  pathname: string,
  href: string,
): "page" | "true" | undefined {
  const path = pathname.replace(/\.html$/, "");
  if (path === href) {
    return "page";
  }
  if (path.startsWith(`${href}/`)) {
    return "true";
  }
  return undefined;
}
