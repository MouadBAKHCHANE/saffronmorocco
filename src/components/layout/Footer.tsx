'use client';

import Link from 'next/link';
import Image from 'next/image';
import { NAV_LINKS, SITE_NAME, IMAGE_URLS, CONTACT_INFO, SOCIAL_LINKS } from '@/lib/constants';
import { SOCIAL_ICONS_MAP } from '@/components/ui/SocialIcons';
import { useT, useLocale } from '@/i18n/LocaleProvider';
import { withLocale } from '@/i18n/routing';

const NAV_KEYS: Record<string, string> = {
  '/': 'nav.home',
  '/about': 'nav.about',
  '/heritage': 'nav.heritage',
  '/products': 'nav.products',
  '/blog': 'nav.blog',
  '/contact': 'nav.contact',
};

const BLOG_CHILD_KEYS: Record<string, string> = {
  '/blog?category=in-cosmetics': 'blogChildren.inCosmetics',
  '/blog?category=in-medicine': 'blogChildren.inMedicine',
  '/blog?category=in-the-kitchen': 'blogChildren.inTheKitchen',
  '/blog?category=saffron-knowledge': 'blogChildren.saffronKnowledge',
};

export default function Footer() {
  const t = useT();
  const { locale } = useLocale();
  const navLabel = (l: { href: string; label: string }) =>
    NAV_KEYS[l.href] ? t(NAV_KEYS[l.href]) : l.label;
  const childLabel = (c: { href: string; label: string }) =>
    BLOG_CHILD_KEYS[c.href] ? t(BLOG_CHILD_KEYS[c.href]) : c.label;
  return (
    <footer className="bg-[#181512]">
      <div className="mx-auto max-w-content px-gutter py-20">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo + description + Socials */}
          <div className="flex flex-col items-center text-center md:items-start md:text-start space-y-8">
            <Image
              src={IMAGE_URLS.logoWhite}
              alt={SITE_NAME}
              width={205}
              height={70}
              className="h-14 w-auto"
            />
            <p className="max-w-xs text-sm tracking-[0.2em] leading-relaxed text-stone-300">
              {t('footer.tagline')}
            </p>

            <div className="flex flex-col gap-4">
              <p className="text-xs uppercase tracking-[0.3em] text-stone-400 font-bold">{t('footer.connect')}</p>
              <div className="flex gap-4">
                {SOCIAL_LINKS.map((link) => {
                  const Icon = SOCIAL_ICONS_MAP[link.platform as keyof typeof SOCIAL_ICONS_MAP];
                  return (
                    <a
                      key={link.platform}
                      href={withLocale(link.href, locale)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant/20 text-stone-300 hover:bg-primary hover:border-primary hover:text-white transition-all duration-300"
                      aria-label={link.label}
                    >
                      {Icon && <Icon className="w-4 h-4" />}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Menu - CENTERED ON MOBILE */}
          <div className="flex flex-col items-center text-center md:items-start md:text-start md:ps-8 lg:ps-16 gap-4">
            <p className="text-sm font-semibold tracking-[0.3em] text-stone-200 mb-2">
              {t('footer.quickLinks')}
            </p>
            {NAV_LINKS.map((link) => (
              <div key={link.href} className="flex flex-col items-center md:items-start gap-2">
                <Link
                  href={withLocale(link.href, locale)}
                  className="text-sm tracking-[0.2em] text-stone-300 transition-colors hover:text-primary"
                >
                  {navLabel(link)}
                </Link>
                {link.children && link.children.length > 0 && (
                  <div className="flex flex-col items-center md:items-start gap-2 ps-0 md:ps-3 md:border-s md:border-outline-variant/15">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={withLocale(child.href, locale)}
                        className="text-xs tracking-[0.2em] uppercase text-stone-400 transition-colors hover:text-primary"
                      >
                        {childLabel(child)}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Contact with icons - CENTERED ON MOBILE */}
          <div className="flex flex-col items-center text-center md:items-start md:text-start gap-4">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-200 mb-2">
              {t('nav.contact')}
            </p>
            <a
              href={CONTACT_INFO.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start md:items-start gap-3 transition-colors hover:text-primary group"
            >
              <span aria-hidden="true" className="material-icons-outlined text-base text-stone-400 mt-0.5 group-hover:text-primary">location_on</span>
              <p className="text-sm leading-relaxed text-stone-300 group-hover:text-primary">
                {CONTACT_INFO.address[0]}
                <br />
                {CONTACT_INFO.address[1]}
              </p>
            </a>
            <a
              href={`tel:${CONTACT_INFO.phone}`}
              className="flex items-center gap-3 text-sm text-stone-300 transition-colors hover:text-primary"
            >
              <span aria-hidden="true" className="material-icons-outlined text-base text-stone-400">phone</span>
              <span dir="ltr">{CONTACT_INFO.phone}</span>
            </a>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="flex items-center gap-3 text-sm text-stone-300 transition-colors hover:text-primary group/footer-mail"
            >
              <span aria-hidden="true" className="material-icons-outlined text-base text-stone-400 group-hover/footer-mail:text-primary">mail</span>
              {CONTACT_INFO.email}
            </a>
          </div>

          {/* Newsletter - CENTERED ON MOBILE */}
          <div className="flex flex-col items-center text-center md:items-start md:text-start gap-4">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-200 mb-2">
              {t('footer.newsletter')}
            </p>
            <p className="text-sm leading-relaxed text-stone-300">
              {t('footer.newsletterDesc')}
            </p>
            <form className="flex w-full max-w-sm gap-0 mt-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder={t('footer.emailPlaceholder')}
                className="flex-1 min-w-0 bg-surface-container-lowest px-4 py-3 text-sm text-on-surface placeholder:text-stone-600 outline-none border border-outline-variant/20 border-e-0 rounded-s-sm focus:border-primary transition-colors"
              />
              <button
                type="submit"
                className="bg-primary px-5 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-white rounded-e-sm hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                {t('footer.subscribe')}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom bar - CENTERED ON MOBILE */}
      <div className="border-t border-outline-variant/10">
        <div className="mx-auto max-w-content px-gutter py-8 flex flex-col gap-6 text-center md:flex-row md:items-center md:justify-between md:text-start">
          <p className="text-xs uppercase tracking-[0.2em] text-stone-400">
            &copy; 2026 {SITE_NAME}. {t('footer.rights')}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 md:justify-end md:pe-20">
            <Link href={withLocale("/privacy", locale)} className="text-xs uppercase tracking-[0.2em] text-stone-300 transition-colors hover:text-primary">
              {t('footer.privacy')}
            </Link>
            <Link href={withLocale("/terms", locale)} className="text-xs uppercase tracking-[0.2em] text-stone-300 transition-colors hover:text-primary">
              {t('footer.terms')}
            </Link>
            <Link href={withLocale("/shipping", locale)} className="text-xs uppercase tracking-[0.2em] text-stone-300 transition-colors hover:text-primary">
              {t('footer.shipping')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
