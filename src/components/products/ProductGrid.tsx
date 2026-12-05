"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { WPProduct, WPProductCategory } from "@/lib/types";
import ProductCard from "./ProductCard";
import { getProductImageForWeight } from "@/lib/product-images";
import { BULK_FROM_PRICE, usd } from "@/lib/pricing";
import FadeUp from "@/components/animations/FadeUp";
import { useT, useLocale } from "@/i18n/LocaleProvider";
import { withLocale } from '@/i18n/routing';

const STATIC_FILTERS = [
  { labelKey: "filters.spice", slug: "spice" },
  { labelKey: "filters.tea", slug: "tea" },
  { labelKey: "filters.bundles", slug: "bundles" },
] as const;

// Map a filter slug to the WordPress category slugs it should include.
// "Bundles" rolls up bundle products and the tea collection.
const FILTER_CATEGORY_SLUGS: Record<string, string[]> = {
  bundles: ["bundles", "tea"],
};

interface ProductGridProps {
  products: WPProduct[];
  categories: WPProductCategory[];
}

export default function ProductGrid({
  products,
  categories,
}: ProductGridProps) {
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const t = useT();
  const { locale } = useLocale();

  // Match static filters to WP categories by slug.
  // null = "All Products"; every other filter maps to one or more WP category slugs.
  const filtered =
    activeFilter === null
      ? products
      : products.filter((p) => {
          const targetSlugs = FILTER_CATEGORY_SLUGS[activeFilter] ?? [activeFilter];
          const targetIds = categories
            .filter((c) => targetSlugs.includes(c.slug))
            .map((c) => c.id);
          return targetIds.some((id) => p.product_category.includes(id));
        });

  // The wholesale selection is a page of its own (/bulk), not a WP product,
  // so it's added by hand under "All" and "Spice".
  const showWholesale = activeFilter === null || activeFilter === "spice";

  // Order: saffron first (Saffron Threads, then the Business pouches right
  // after it), then everything else (the teas).
  const spiceIds = categories.filter((c) => c.slug === "spice").map((c) => c.id);
  const isSpice = (p: WPProduct) => p.product_category.some((id) => spiceIds.includes(id));
  const spiceProducts = filtered.filter(isSpice);
  const otherProducts = filtered.filter((p) => !isSpice(p));

  const renderProduct = (product: WPProduct, i: number) => {
    const fallback =
      product._embedded?.["wp:featuredmedia"]?.[0]?.source_url ?? "";
    const weight = product.meta?.weight;
    const image = getProductImageForWeight(weight, fallback);
    const excerpt = product.excerpt.rendered
      .replace(/<[^>]+>/g, "")
      .trim();

    return (
      <FadeUp key={product.id} delay={i * 0.05}>
        <ProductCard
          title={product.title.rendered}
          slug={product.slug}
          image={image}
          price={product.meta?.price}
          weight={weight}
          excerpt={excerpt}
        />
      </FadeUp>
    );
  };

  const businessCard = (
    <FadeUp delay={spiceProducts.length * 0.05}>
      <Link href={withLocale("/business", locale)} className="group block">
        <div className="relative aspect-[4/5] overflow-hidden bg-surface-container-low rounded-sm mb-6 shadow-xl">
          <Image
            src="/images/bulk-selection.png"
            alt={t("bulk.cardTitle")}
            fill
            className="object-cover transition-transform duration-[1500ms] group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <span dir="ltr" className="absolute top-4 start-4 glass-effect px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.3em] text-on-surface border border-white/10 rounded-sm">
            50–500g
          </span>
        </div>

        <div className="space-y-3">
          <h3 className="font-headline text-xl md:text-2xl text-on-surface leading-snug italic group-hover:text-primary transition-colors">
            {t("bulk.cardTitle")}
          </h3>
          <p className="text-stone-500 text-sm font-light leading-relaxed line-clamp-2">
            {t("bulk.cardExcerpt")}
          </p>
          <div className="flex items-center justify-between pt-4 border-t border-outline-variant/10">
            <span className="font-headline text-primary text-lg">
              {t("bulk.from")} <span dir="ltr">{usd(BULK_FROM_PRICE)}</span>
            </span>
            <span className="text-primary text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-500">
              {t("cta.discover")} <span className="inline-block rtl:-scale-x-100">→</span>
            </span>
          </div>
        </div>
      </Link>
    </FadeUp>
  );

  return (
    <div>
      {/* Editorial filter bar */}
      <div className="border-b border-outline-variant/10 pb-4 mb-10 md:mb-16 -mx-8 sm:-mx-12 md:mx-0">
        <div className="relative">
          <div className="flex flex-nowrap md:flex-wrap gap-4 md:gap-10 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-gutter md:px-0 pe-20 md:pe-0">
            <button
              type="button"
              onClick={() => setActiveFilter(null)}
              className={`shrink-0 text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] py-1.5 px-3 md:px-0 md:py-0 pb-2 relative rounded-full md:rounded-none transition-colors ${
                activeFilter === null
                  ? "text-primary bg-primary/10 md:bg-transparent"
                  : "text-stone-400 hover:text-on-surface"
              }`}
            >
              {t("filters.allProducts")}
              {activeFilter === null && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary hidden md:block" />
              )}
            </button>
            {STATIC_FILTERS.map((f) => (
              <button
                key={f.slug}
                type="button"
                onClick={() => setActiveFilter(activeFilter === f.slug ? null : f.slug)}
                className={`shrink-0 text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] py-1.5 px-3 md:px-0 md:py-0 pb-2 relative rounded-full md:rounded-none transition-colors ${
                  activeFilter === f.slug
                    ? "text-primary bg-primary/10 md:bg-transparent"
                    : "text-stone-400 hover:text-on-surface"
                }`}
              >
                {t(f.labelKey)}
                {activeFilter === f.slug && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary hidden md:block" />
                )}
              </button>
            ))}
            <Link
              href={withLocale("/bulk", locale)}
              className="shrink-0 text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] py-1.5 px-3 md:px-0 md:py-0 pb-2 relative rounded-full md:rounded-none text-stone-400 hover:text-primary transition-colors"
            >
              {t("filters.wholesale")}
            </Link>
          </div>
          {/* Scroll hint — mobile only */}
          <div className="absolute right-0 rtl:right-auto rtl:left-0 top-0 bottom-0 w-14 flex items-center justify-end bg-gradient-to-l rtl:bg-gradient-to-r from-surface via-surface/80 to-transparent pointer-events-none md:hidden">
            <span aria-hidden="true" className="material-icons-outlined text-primary text-base me-1 animate-[pulse_1.5s_ease-in-out_infinite] rtl:-scale-x-100">
              chevron_right
            </span>
          </div>
        </div>
      </div>

      {/* Editorial product grid */}
      {filtered.length === 0 && !showWholesale ? (
        <p className="py-24 text-center text-on-surface-variant font-light">
          {t("filters.noProducts")}
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          {spiceProducts.map((product, i) => renderProduct(product, i))}
          {showWholesale && businessCard}
          {otherProducts.map((product, i) =>
            renderProduct(product, spiceProducts.length + (showWholesale ? 1 : 0) + i)
          )}
        </div>
      )}
    </div>
  );
}
