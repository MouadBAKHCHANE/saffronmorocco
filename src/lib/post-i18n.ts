import type { WPPost } from "./types";
import type { Locale } from "@/i18n/dictionaries";

/**
 * Post translations live in post.meta as `<field>_<locale>` (title_ar,
 * excerpt_fr, …). Anything missing falls back to the English WordPress field.
 */
type PostMeta = WPPost["meta"];

function pick(meta: PostMeta, field: string, locale: Locale, fallback: string): string {
  if (locale === "en" || !meta) return fallback;
  return meta[`${field}_${locale}`] || fallback;
}

/** Localized title, falling back to the English rendered title. */
export function localizedTitle(post: Pick<WPPost, "meta" | "title">, locale: Locale): string {
  return pick(post.meta, "title", locale, post.title.rendered);
}

/** Localized excerpt with fallback. */
export function localizedExcerpt(post: Pick<WPPost, "meta" | "excerpt">, locale: Locale): string {
  return pick(post.meta, "excerpt", locale, post.excerpt.rendered);
}

/** Localized full content (Gutenberg HTML) with fallback. */
export function localizedContent(post: Pick<WPPost, "meta" | "content">, locale: Locale): string {
  return pick(post.meta, "content", locale, post.content.rendered);
}

/**
 * Dictionary key for a blog category's display name, e.g.
 * "in-the-kitchen" → "blogChildren.inTheKitchen". Undefined for categories
 * with no translation (the WordPress name is shown as is).
 */
const CATEGORY_KEYS: Record<string, string> = {
  "in-cosmetics": "blogChildren.inCosmetics",
  "in-medicine": "blogChildren.inMedicine",
  "in-the-kitchen": "blogChildren.inTheKitchen",
  "saffron-knowledge": "blogChildren.saffronKnowledge",
};

export function categoryLabel(
  category: { slug?: string; name: string } | undefined,
  t: (key: string) => string
): string {
  if (!category) return "";
  const key = category.slug ? CATEGORY_KEYS[category.slug] : undefined;
  return key ? t(key) : category.name;
}

/** BCP 47 tag for post dates. Arabic keeps Western digits, as the rest of the site does. */
export const DATE_LOCALE: Record<Locale, string> = {
  en: "en-US",
  fr: "fr-FR",
  es: "es-ES",
  ar: "ar-u-nu-latn",
};

export function formatPostDate(iso: string, locale: Locale): string {
  return new Date(iso).toLocaleDateString(DATE_LOCALE[locale], {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
