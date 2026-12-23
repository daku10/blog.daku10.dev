/**
 * The `aria-current` value for a navigation link: "page" on the page itself,
 * "true" on a page under it, and nothing elsewhere.
 */
export function ariaCurrent(
  pathname: string,
  href: string,
): "page" | "true" | undefined {
  if (pathname === href) {
    return "page";
  }
  if (pathname.startsWith(`${href}/`)) {
    return "true";
  }
  return undefined;
}
