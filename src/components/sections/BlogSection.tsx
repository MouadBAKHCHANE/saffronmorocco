'use client';

import Link from 'next/link';
import Image from 'next/image';
import FadeUp from '@/components/animations/FadeUp';
import ScaleIn from '@/components/animations/ScaleIn';
import { useT, useLocale } from '@/i18n/LocaleProvider';
import { withLocale } from '@/i18n/routing';
import SecondaryCta from '@/components/ui/SecondaryCta';
import { categoryLabel, formatPostDate } from '@/lib/post-i18n';

export interface BlogSectionPost {
  title: string;
  slug: string;
  excerpt: string;
  image: string;
  category: { slug: string; name: string };
  /** ISO date, formatted per locale here */
  date: string;
  readingMinutes: number;
  /** title_<locale> / excerpt_<locale> translations (plain text excerpt or HTML) */
  meta: Record<string, string | undefined>;
}

export default function BlogSection({ posts }: { posts: BlogSectionPost[] }) {
  const t = useT();
  const { locale } = useLocale();
  return (
    <section className="py-24 bg-surface overflow-hidden">
      <div className="max-w-7xl mx-auto px-gutter">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <FadeUp>
              <span className="text-primary text-[10px] font-bold tracking-[0.4em] uppercase mb-6 block">
                {t('blogSection.overline')}
              </span>
              <h2 className="font-headline text-5xl sm:text-7xl text-on-surface leading-[1.1]">
                {t('blogSection.titleLine1')}{" "}<br/>
                <span className="italic text-primary">{t('blogSection.titleAccent')}</span>
              </h2>
            </FadeUp>
          </div>
          <FadeUp delay={0.2}>
            <SecondaryCta href={withLocale("/blog", locale)}>{t('blogSection.viewAll')}</SecondaryCta>
          </FadeUp>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {posts.map((p, i) => {
            const post = {
              ...p,
              title: (locale !== 'en' && p.meta[`title_${locale}`]) || p.title,
              excerpt: ((locale !== 'en' && p.meta[`excerpt_${locale}`]) || p.excerpt).replace(/<[^>]+>/g, '').trim(),
              category: categoryLabel(p.category, t),
              date: formatPostDate(p.date, locale),
              readingTime: `${p.readingMinutes} ${t('blogList.minRead')}`,
            };
            return (
            <Link key={post.slug} href={withLocale(`/blog/${post.slug}`, locale)} className="group block">
              <FadeUp delay={i * 0.1}>
                <ScaleIn>
                  <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden mb-8 shadow-xl">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </ScaleIn>
                
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-primary text-[10px] font-bold tracking-[0.3em] uppercase">
                    {post.category}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-stone-300" />
                  <span className="text-stone-400 text-[10px] font-medium tracking-tight">
                    {post.readingTime}
                  </span>
                </div>

                <h3 className="font-headline text-2xl text-on-surface mb-4 group-hover:text-primary transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="text-stone-500 text-sm font-light leading-relaxed mb-6 line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-stone-400 text-[10px] font-medium tracking-tight">
                    {post.date}
                  </span>
                  <span className="text-primary text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                    {t('cta.readMore')}
                  </span>
                </div>
              </FadeUp>
            </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
