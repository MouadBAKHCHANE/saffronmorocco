import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPost, getPosts, getAllPostSlugs } from "@/lib/wordpress";
import { decodeEntities } from "@/lib/schema";
import { alternatesFor, SITE_URL } from "@/i18n/routing";
import { OG_LOCALE } from "@/i18n/seo";
import BlogPostView from "@/components/blog/BlogPostView";

/**
 * /ar/blog/<slug> — an article in Arabic. Only Arabic has translated
 * articles; /fr/blog/* and /es/blog/* are 404s.
 *
 * A post with no Arabic translation yet still renders (in English, inside
 * the Arabic layout) so links never break, but it is noindex with its
 * canonical on the English page, so it can't compete with it as a duplicate.
 */

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  if (params.locale !== "ar") return [];
  const slugs = await getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (locale !== "ar") return {};
  const post = await getPost(slug);
  if (!post) return {};

  const translated = Boolean(post.meta?.content_ar);
  const title = decodeEntities(post.meta?.title_ar || post.title.rendered);
  const description = (post.meta?.excerpt_ar || post.excerpt.rendered)
    .replace(/<[^>]+>/g, "")
    .trim()
    .slice(0, 160);
  const image = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

  if (!translated) {
    return {
      title: { absolute: title },
      description,
      robots: { index: false, follow: true },
      alternates: { canonical: `${SITE_URL}/blog/${slug}` },
    };
  }

  return {
    title: { absolute: title },
    description,
    alternates: {
      ...alternatesFor(`/blog/${slug}`),
      canonical: `${SITE_URL}/ar/blog/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: "article",
      url: `${SITE_URL}/ar/blog/${slug}`,
      locale: OG_LOCALE.ar,
      images: image ? [{ url: image }] : undefined,
    },
  };
}

export default async function ArabicBlogPostPage({ params }: Props) {
  const { locale, slug } = await params;
  if (locale !== "ar") notFound();

  const [post, recentPosts] = await Promise.all([getPost(slug), getPosts(1, 4)]);
  if (!post) notFound();

  const relatedPosts = recentPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const postUrl = `${SITE_URL}/ar/blog/${slug}`;
  const featuredImage = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
  const title = decodeEntities(post.meta?.title_ar || post.title.rendered);
  const excerpt = (post.meta?.excerpt_ar || post.excerpt.rendered).replace(/<[^>]+>/g, "").trim();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${postUrl}#article`,
        headline: title,
        description: excerpt,
        ...(featuredImage && {
          image: featuredImage.startsWith("http") ? featuredImage : `${SITE_URL}${featuredImage}`,
        }),
        datePublished: post.date,
        dateModified: post.modified,
        inLanguage: "ar",
        mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
        author: {
          "@type": "Organization",
          name: "iD BAKHCHANE, Bakhchane Saffron Cooperative",
          url: SITE_URL,
        },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${SITE_URL}/ar` },
          { "@type": "ListItem", position: 2, name: "المدونة", item: `${SITE_URL}/ar/blog` },
          { "@type": "ListItem", position: 3, name: title, item: postUrl },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogPostView post={post} relatedPosts={relatedPosts} />
    </>
  );
}
