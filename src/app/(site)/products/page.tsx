import { alternatesFor, withLocale } from "@/i18n/routing";
import type { Locale } from "@/i18n/dictionaries";
import { ld, collectionPage } from "@/lib/schema";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getProducts, getProductCategories } from "@/lib/wordpress";
import { IMAGE_URLS } from "@/lib/constants";
import ProductGrid from "@/components/products/ProductGrid";
import ProductsPageHero from "@/components/products/ProductsPageHero";
import FadeUp from "@/components/animations/FadeUp";

export const metadata: Metadata = {
  title: "Buy Moroccan Saffron Online | AOP Taliouine",
  description:
    "Shop premium Moroccan saffron direct from Taliouine. AOP certified threads, powders, tea infusions, and gift bundles. Hand-harvested, ISO 3632 Cat I, worldwide shipping.",
  keywords: [
    "buy moroccan saffron",
    "saffron threads online",
    "premium saffron",
    "taliouine saffron shop",
    "saffron powder",
    "saffron tea",
    "AOP saffron",
  ],
  alternates: alternatesFor("/products"),
  openGraph: {
    title: "Buy Moroccan Saffron Online | AOP Taliouine",
    description:
      "Premium AOP saffron from Taliouine, Morocco. Direct from the Bakhchane Cooperative. Worldwide shipping.",
    type: "website",
    url: "https://saffronmorocco.com/products",
  },
};

/**
 * Rendered at /products and, via the [locale] re-export, at /fr|es/products.
 * Server component, so it reads the locale from params rather than the client
 * context — otherwise its in-page links would send French visitors to English.
 */
export default async function ProductsPage({
  params,
}: {
  params?: Promise<{ locale?: string }>;
}) {
  const locale = (((await params)?.locale) ?? "en") as Locale;
  const [products, categories] = await Promise.all([
    getProducts(),
    getProductCategories(),
  ]);

  const productItems = products.map((p) => ({
    name: p.title.rendered,
    path: `/products/${p.slug}`,
  }));

  return (
    <main className="min-h-screen bg-surface selection:bg-primary/30">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={ld(
          collectionPage({
            path: "/products",
            name: "Buy Moroccan Saffron Online",
            description:
              "Premium AOP saffron from Taliouine, Morocco. Threads, tea infusions and gift bundles, direct from the Bakhchane Cooperative.",
            items: productItems,
            crumbs: [{ name: "Home", path: "" }, { name: "Products", path: "/products" }],
          })
        )}
      />
      {/* ── Editorial Hero ── */}
      <section className="relative min-h-[50vh] flex items-center pt-28 pb-10 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={IMAGE_URLS.productsHero}
            alt="iD BAKHCHANE saffron collection"
            fill
            priority
            className="object-cover opacity-80"
          />
          <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-black/70 to-transparent" />
          <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-black/60 to-transparent" />
          <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-surface/80 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-surface to-transparent" />
          <div className="absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-surface/70 via-surface/30 to-transparent" />
        </div>

        <ProductsPageHero />
      </section>

      {/* ── Collection ── */}
      <section className="max-w-7xl mx-auto px-gutter pb-16 md:pb-32">
        <ProductGrid products={products} categories={categories} />
      </section>

      {/* ── Additional Collections — Saffron Tea Atelier ── */}
      <section className="max-w-7xl mx-auto px-gutter pb-24 md:pb-32">
        <FadeUp>
          <Link
            href={withLocale("/tea", locale)}
            className="group relative flex flex-col md:flex-row items-stretch gap-0 rounded-sm overflow-hidden border border-outline-variant/10 hover:border-primary/30 transition-all duration-500 shadow-xl hover:shadow-2xl bg-gradient-to-br from-surface-container-low/40 via-surface-container/20 to-surface-container-low/40"
          >
            {/* Left — Image with overlay tag */}
            <div className="relative w-full md:w-2/5 aspect-[4/3] md:aspect-auto shrink-0 overflow-hidden">
              <Image
                src={IMAGE_URLS.teaCollection}
                alt="Saffron tea infusion collection"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              {/* Image gradient veil for legibility of overlay tag */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-surface/30 md:to-transparent" />
              {/* "New" badge */}
              <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/90 backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-white">
                  Just Launched
                </span>
              </div>
              {/* Decorative tin-count chip */}
              <div className="absolute bottom-4 left-4 hidden md:flex items-baseline gap-1.5 px-3 py-1.5 rounded-sm bg-surface/80 backdrop-blur-md border border-outline-variant/40">
                <span className="font-headline text-2xl text-primary italic leading-none">12</span>
                <span className="text-[9px] uppercase tracking-widest text-on-surface-variant font-medium">sachets / tin</span>
              </div>
            </div>

            {/* Right — Editorial content */}
            <div className="relative flex-1 flex flex-col justify-between p-8 md:p-12 lg:p-14">
              {/* Top — overline + headline + tasting note */}
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <div className="h-px w-8 bg-primary" />
                  <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-primary">
                    Tea Atelier
                  </p>
                </div>

                <h3 className="font-headline text-3xl md:text-4xl lg:text-5xl text-on-surface leading-[1.05] tracking-tight">
                  Saffron Tea
                  <br />
                  <span className="italic font-light text-primary">Infusions</span>
                </h3>

                <p className="text-on-surface-variant text-sm md:text-base font-light leading-relaxed max-w-md italic border-s-2 border-primary/20 ps-4">
                  &ldquo;A symphony of world-class tea leaves and the legendary saffron of Taliouine.&rdquo;
                </p>
              </div>

              {/* Middle — blend chips */}
              <div className="mt-8 flex flex-wrap gap-2">
                {[
                  { name: "Sencha", note: "Green" },
                  { name: "Rooibos", note: "Caffeine-free" },
                  { name: "Chai", note: "Spiced" },
                ].map((blend) => (
                  <div
                    key={blend.name}
                    className="group/chip flex items-center gap-2 px-3.5 py-2 rounded-full bg-surface-container-low/60 border border-outline-variant/15 hover:border-primary/40 transition-colors"
                  >
                    <span aria-hidden="true" className="material-icons-outlined text-primary text-xs scale-90">local_cafe</span>
                    <span className="text-xs font-headline italic text-on-surface">{blend.name}</span>
                    <span className="text-[9px] uppercase tracking-wider text-stone-500 hidden sm:inline">· {blend.note}</span>
                  </div>
                ))}
              </div>

              {/* Bottom — CTA */}
              <div className="mt-8 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-headline text-lg text-primary font-bold">$35</span>
                  <span className="text-stone-500 text-xs">|</span>
                  <span className="font-headline text-lg text-primary font-bold">$38</span>
                  <span className="text-[9px] uppercase tracking-widest text-on-surface-variant ms-1">/ tin</span>
                </div>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-primary group-hover:gap-4 transition-all">
                  Discover the series
                  <span aria-hidden="true" className="material-icons-outlined text-base group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform rtl:-scale-x-100">east</span>
                </span>
              </div>

              {/* Decorative oversized initial */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 -right-2 select-none font-headline text-[10rem] leading-none text-primary/[0.04] italic"
              >
                T
              </div>
            </div>
          </Link>
        </FadeUp>
      </section>

      {/* ── Bulk CTA ── */}
      <section className="max-w-7xl mx-auto px-gutter pb-24 md:pb-32">
        <FadeUp>
          <Link
            href={withLocale("/bulk", locale)}
            className="group flex flex-col md:flex-row items-center gap-6 md:gap-12 bg-surface-container-low/20 border border-outline-variant/10 rounded-sm p-6 md:p-10 hover:border-primary/30 transition-colors"
          >
            <div className="relative w-40 h-40 md:w-64 md:h-64 shrink-0 rounded-sm overflow-hidden">
              <Image
                src="/images/bulk-selection.png"
                alt="Bulk saffron"
                fill
                className="object-cover"
              />
            </div>
            <div className="text-center md:text-start flex-1 space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary">
                Wholesale
              </p>
              <h3 className="font-headline text-2xl md:text-3xl text-on-surface italic">
                Need Larger Quantities?
              </h3>
              <p className="text-stone-500 text-sm font-light max-w-lg">
                From 50g to 500g, explore our bulk selection for restaurants, retailers, and distributors.
              </p>
            </div>
            <span aria-hidden="true" className="material-icons-outlined text-primary text-2xl group-hover:translate-x-2 rtl:group-hover:-translate-x-2 transition-transform hidden md:block rtl:-scale-x-100">
              east
            </span>
          </Link>
        </FadeUp>
      </section>
    </main>
  );
}
