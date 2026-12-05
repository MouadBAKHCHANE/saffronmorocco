import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ld, collectionPage } from "@/lib/schema";
import { getPosts, getCategories } from "@/lib/wordpress";
import { IMAGE_URLS } from "@/lib/constants";
import { alternatesFor, SITE_URL } from "@/i18n/routing";
import { OG_LOCALE } from "@/i18n/seo";
import BlogList from "@/components/blog/BlogList";
import BlogPageHero from "@/components/blog/BlogPageHero";
import BlogNewsletter from "@/components/blog/BlogNewsletter";

/**
 * /ar/blog — the blog index in Arabic. The blog is translated into Arabic
 * only, so /fr/blog and /es/blog don't exist (French and Spanish readers are
 * sent to the English /blog).
 */

type Props = { params: Promise<{ locale: string }> };

const TITLE = "دليل الزعفران: وصفات وفوائد صحية ونصائح الشراء";
const DESCRIPTION =
  "تعرّف على طريقة استعمال الزعفران، وكيف تميّز الزعفران الأصلي من المغشوش، ووصفات وجرعات وفوائد صحية، وقصص من تراث تعاونية iD BAKHCHANE في تالوين.";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "ar") return {};
  return {
    title: { absolute: `${TITLE} | iD BAKHCHANE` },
    description: DESCRIPTION,
    alternates: { ...alternatesFor("/blog"), canonical: `${SITE_URL}/ar/blog` },
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      type: "website",
      url: `${SITE_URL}/ar/blog`,
      locale: OG_LOCALE.ar,
    },
  };
}

export default async function ArabicBlogPage({ params }: Props) {
  const { locale } = await params;
  if (locale !== "ar") notFound();

  const [posts, categories] = await Promise.all([getPosts(1, 20), getCategories()]);
  const displayCategories = categories.filter(
    (c) => c.slug !== "uncategorized" && c.count > 0
  );

  return (
    <main className="min-h-screen bg-surface pt-32 pb-24 selection:bg-primary/30">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={ld(
          collectionPage({
            path: "/ar/blog",
            name: TITLE,
            description: DESCRIPTION,
            items: posts.map((p) => ({
              name: p.meta?.title_ar || p.title.rendered,
              path: `/ar/blog/${p.slug}`,
            })),
            crumbs: [
              { name: "الرئيسية", path: "/ar" },
              { name: "المدونة", path: "/ar/blog" },
            ],
          })
        )}
      />
      <section className="max-w-7xl mx-auto px-gutter mb-24">
        <BlogPageHero />
        <Suspense fallback={null}>
          <BlogList posts={posts} categories={displayCategories} />
        </Suspense>
      </section>

      <section className="mt-28 bg-on-surface py-24 px-gutter overflow-hidden relative">
        <div className="absolute top-0 left-0 w-1/3 h-full opacity-10 pointer-events-none">
          <Image src={IMAGE_URLS.aboutBotany} alt="" fill className="object-cover grayscale" />
        </div>
        <BlogNewsletter />
      </section>
    </main>
  );
}
