import type { Locale } from "./dictionaries";

export const SITE_URL = "https://saffronmorocco.com";

/** English is served from the root; only these carry a URL prefix. */
export const PREFIXED_LOCALES = ["fr", "es", "ar"] as const;
export type PrefixedLocale = (typeof PREFIXED_LOCALES)[number];

export function isPrefixedLocale(v: string): v is PrefixedLocale {
  return (PREFIXED_LOCALES as readonly string[]).includes(v);
}

/**
 * Routes that exist in every language.
 *
 * Deliberately excludes /blog/* and /products/*: their article and product
 * copy isn't translated into every language, and publishing English text on a
 * French URL is duplicate content, not localisation. The blog is the partial
 * case: see BLOG_LOCALES.
 */
export const LOCALIZED_ROUTES = [
  "",
  "/about",
  "/heritage",
  "/products",
  "/tea",
  "/bundles",
  "/bulk",
  "/business",
  "/contact",
  "/privacy",
  "/terms",
  "/shipping",
] as const;

export type LocalizedRoute = (typeof LOCALIZED_ROUTES)[number];

export function isLocalizedRoute(path: string): path is LocalizedRoute {
  return (LOCALIZED_ROUTES as readonly string[]).includes(path);
}

/**
 * The blog (/blog and /blog/<slug>) is translated into Arabic only: English
 * at /blog, Arabic at /ar/blog. French and Spanish readers get English.
 */
export const BLOG_LOCALES: readonly Locale[] = ["en", "ar"];

export function isBlogRoute(path: string): boolean {
  return path === "/blog" || path.startsWith("/blog/");
}

/** Languages a route is published in (English-only routes return ["en"]). */
export function routeLocales(path: string): readonly Locale[] {
  if (isLocalizedRoute(path)) return ["en", ...PREFIXED_LOCALES];
  if (isBlogRoute(path)) return BLOG_LOCALES;
  return ["en"];
}

/** Whether `path` has a version in `locale`. */
export function hasLocale(path: string, locale: Locale): boolean {
  return routeLocales(path).includes(locale);
}

/** Path for a route in a locale: "" for en, "/fr/about" for fr. */
export function localePath(route: string, locale: Locale): string {
  const clean = route === "/" ? "" : route;
  if (locale === "en") return clean || "/";
  return `/${locale}${clean}`;
}

/**
 * hreflang cluster for a route, for Next's `alternates`.
 * Every page in the cluster lists every other plus x-default, which is what
 * makes the annotations reciprocal — Google ignores one-way hreflang.
 */
export function alternatesFor(route: string) {
  const locales = routeLocales(route);
  if (locales.length === 1) {
    // English-only page: canonical only, no language alternates to claim.
    return { canonical: localePath(route, "en") };
  }
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = `${SITE_URL}${localePath(route, l)}`;
  languages["x-default"] = `${SITE_URL}${localePath(route, "en")}`;
  return { canonical: localePath(route, "en"), languages };
}

/** Same cluster, but canonical points at the localized URL. */
export function alternatesForLocale(route: string, locale: PrefixedLocale) {
  const base = alternatesFor(route);
  return { ...base, canonical: `${SITE_URL}${localePath(route, locale)}` };
}

/** Rewrite an internal href into the active locale. */
export function withLocale(href: string, locale: Locale): string {
  if (locale === "en") return href;
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  // query strings live on localized routes too (/fr/blog?category=…)
  const [path, query] = href.split("?");
  const normalized = path === "/" ? "" : path.replace(/\/$/, "");
  if (!hasLocale(normalized, locale)) return href; // untranslated: stay English
  return `/${locale}${normalized}${query ? `?${query}` : ""}` || `/${locale}`;
}
