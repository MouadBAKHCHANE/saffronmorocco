import type { MetadataRoute } from "next";
import { getPosts, getProducts, getArabicPostSlugs } from "@/lib/wordpress";
import { LOCALIZED_ROUTES, localePath } from "@/i18n/routing";

const BASE_URL = "https://saffronmorocco.com";

/** Last significant edit of the static/section pages. */
const STATIC_LASTMOD = new Date("2026-05-04");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, products, arabicSlugs] = await Promise.all([
    getPosts(1, 100),
    getProducts(),
    getArabicPostSlugs(),
  ]);

  const newestContent = new Date(
    Math.max(
      STATIC_LASTMOD.getTime(),
      ...posts.map((p) => new Date(p.modified).getTime()),
      ...products.map((p) => new Date(p.modified).getTime())
    )
  );

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: newestContent,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/heritage`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/products`,
      lastModified: newestContent,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/tea`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/bundles`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/bulk`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/business`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: newestContent,
      changeFrequency: "weekly",
      priority: 0.7,
      alternates: { languages: { en: `${BASE_URL}/blog`, ar: `${BASE_URL}/ar/blog` } },
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/shipping`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const productPages: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${BASE_URL}/products/${p.slug}`,
    lastModified: new Date(p.modified),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  /** English + Arabic pair for a blog path, when the Arabic version exists. */
  const blogAlternates = (path: string) => ({
    languages: {
      en: `${BASE_URL}${path}`,
      ar: `${BASE_URL}/ar${path}`,
    },
  });
  const hasArabic = (slug: string) => arabicSlugs.includes(slug);

  const postPages: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${BASE_URL}/blog/${p.slug}`,
    lastModified: new Date(p.modified),
    changeFrequency: "monthly" as const,
    priority: 0.6,
    ...(hasArabic(p.slug) && { alternates: blogAlternates(`/blog/${p.slug}`) }),
  }));

  /** The blog is translated into Arabic only (/ar/blog, /ar/blog/<slug>). */
  const arabicBlogPages: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/ar/blog`,
      lastModified: newestContent,
      changeFrequency: "weekly" as const,
      priority: 0.6,
      alternates: blogAlternates("/blog"),
    },
    ...posts
      .filter((p) => hasArabic(p.slug))
      .map((p) => ({
        url: `${BASE_URL}/ar/blog/${p.slug}`,
        lastModified: new Date(p.modified),
        changeFrequency: "monthly" as const,
        priority: 0.5,
        alternates: blogAlternates(`/blog/${p.slug}`),
      })),
  ];

  /**
   * Localized URLs. Each entry carries the full hreflang cluster so the
   * sitemap states the same relationships as the page-level tags — Google
   * accepts either, and agreeing in both places avoids conflicting signals.
   */
  const localizedPages: MetadataRoute.Sitemap = LOCALIZED_ROUTES.flatMap((route) =>
    (["fr", "es", "ar"] as const).map((locale) => ({
      url: `${BASE_URL}${localePath(route, locale)}`,
      lastModified: route === "" || route === "/products" ? newestContent : STATIC_LASTMOD,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 0.9 : 0.6,
      alternates: {
        languages: {
          en: `${BASE_URL}${localePath(route, "en")}`,
          fr: `${BASE_URL}${localePath(route, "fr")}`,
          es: `${BASE_URL}${localePath(route, "es")}`,
          ar: `${BASE_URL}${localePath(route, "ar")}`,
        },
      },
    }))
  );

  return [
    ...localizedPages, ...staticPages, ...productPages, ...postPages, ...arabicBlogPages];
}
