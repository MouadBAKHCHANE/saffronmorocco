'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import useScrollDirection from '@/hooks/useScrollDirection';
import { NAV_LINKS, SITE_NAME, IMAGE_URLS, SOCIAL_LINKS, isDarkHero } from '@/lib/constants';
import { SOCIAL_ICONS_MAP } from '@/components/ui/SocialIcons';
import SearchOverlay from './SearchOverlay';
import LanguageSwitcher from '@/components/ui/LanguageSwitcher';
import { useT, useLocale } from '@/i18n/LocaleProvider';
import { withLocale } from '@/i18n/routing';

// Map nav hrefs to translation keys.
const NAV_TRANSLATION_KEYS: Record<string, string> = {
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

export default function Header() {
  const pathname = usePathname();
  const { isScrolled } = useScrollDirection();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const t = useT();
  const { locale } = useLocale();
  const isHomepage = pathname === '/';
  const overDarkHero = isDarkHero(pathname) && !isScrolled && !mobileOpen;
  /**
   * Header content is always light — white nav, white logo, on every
   * breakpoint. That only reads if the bar itself is never transparent over a
   * light page, so the background stays see-through only above a dark hero.
   */
  const chromeDark = true;
  const solidBar = mobileOpen || isScrolled || !isDarkHero(pathname);
  const navLabel = (link: { href: string; label: string }) => {
    const key = NAV_TRANSLATION_KEYS[link.href];
    return key ? t(key) : link.label;
  };
  const childLabel = (child: { href: string; label: string }) => {
    const key = BLOG_CHILD_KEYS[child.href];
    return key ? t(key) : child.label;
  };

  const toggleExpand = (href: string) => {
    setExpandedItems(prev => 
      prev.includes(href) ? prev.filter(h => h !== href) : [...prev, href]
    );
  };

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-[400ms] ease-in-out ${
        mobileOpen
          ? 'bg-[#1A1714]'
          : isScrolled
          ? 'bg-[#1A1714]/92 backdrop-blur-xl shadow-[0px_24px_48px_rgba(0,0,0,0.28)]'
          : solidBar
          ? 'bg-[#1A1714]'
          : 'bg-transparent'
      }`}
    >
      <div className="relative mx-auto flex h-16 lg:h-20 max-w-wide items-center justify-between px-gutter">
        <Link href={withLocale("/", locale)} className="relative z-[60] flex-shrink-0">
          <Image
            src={chromeDark ? IMAGE_URLS.logoWhite : IMAGE_URLS.logoBranding}
            alt={SITE_NAME}
            width={176}
            height={60}
            className={`h-10 lg:h-12 w-auto transition-all ${chromeDark ? 'drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]' : ''}`}
            priority
          />
        </Link>

        {/* Right – nav + icons */}
        <div className="hidden items-center gap-12 lg:flex">
          {/* Arabic: nav centred in the bar, logo and actions at either end */}
          <nav className="flex items-center gap-10 rtl:absolute rtl:left-1/2 rtl:-translate-x-1/2 rtl:gap-8 xl:rtl:gap-10">
            {NAV_LINKS.filter((link) => link.href !== '/contact').map((link) => {
              const isActive = pathname === link.href;
              const hasChildren = !!link.children?.length;
              return (
                <div key={link.href} className="relative group">
                  <Link
                    href={withLocale(link.href, locale)}
                    className={`font-headline text-base tracking-widest font-light transition-colors duration-300 inline-flex items-center gap-1 ${
                      isActive
                        ? (chromeDark ? 'text-white border-b border-white/70 pb-1' : 'text-primary border-b border-primary pb-1')
                        : chromeDark
                          ? 'text-white/85 hover:text-primary-on-dark'
                          : 'text-on-surface hover:text-primary'
                    }`}
                  >
                    {navLabel(link)}
                    {hasChildren && (
                      <span aria-hidden="true" className="material-icons-outlined text-base scale-75 opacity-70 transition-transform group-hover:rotate-180">
                        expand_more
                      </span>
                    )}
                  </Link>
                  {hasChildren && (
                    <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                      <div className="min-w-[220px] rounded-sm border border-outline-variant/20 bg-surface/95 backdrop-blur-xl shadow-2xl py-3">
                        {link.children!.map((child) => (
                          <Link
                            key={child.href}
                            href={withLocale(child.href, locale)}
                            className="block px-5 py-2.5 text-xs tracking-[0.15em] uppercase text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors"
                          >
                            {childLabel(child)}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className={`flex items-center gap-3 ${chromeDark ? 'header-over-hero' : ''}`}>
            <button
              type="button"
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:border-primary hover:text-primary ${
                chromeDark
                  ? 'border-white/30 text-white/85 hover:text-primary-on-dark'
                  : 'border-outline text-on-surface-variant'
              }`}
            >
              <span aria-hidden="true" className="material-icons-outlined text-xl font-light scale-[0.8] opacity-70 transition-all">search</span>
            </button>
            <LanguageSwitcher dark={chromeDark} />
            <Link
              href={withLocale("/contact", locale)}
              className="ms-1 inline-flex h-10 items-center rounded-md bg-primary px-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-primary-container"
            >
              {t('nav.contact')}
            </Link>
          </div>
        </div>

        {/* Mobile Hamburger/Close */}
        <div className="flex items-center gap-2 lg:hidden">
          {/* language lives in the bar on small screens, not inside the drawer,
              so it is reachable without opening the menu */}
          <div className="relative z-[60]">
            <LanguageSwitcher dark={chromeDark} />
          </div>
          <button
            type="button"
            className="relative z-[60] flex h-10 w-10 flex-col items-center justify-center gap-[6px]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`block h-[1.5px] w-6 transition-all duration-300 ${
                mobileOpen
                  ? 'translate-y-[7.5px] rotate-45 bg-primary'
                  : chromeDark ? 'bg-white' : 'bg-on-surface'
              }`}
            />
            <span
              className={`block h-[1.5px] w-4 ms-auto transition-all duration-300 ${
                mobileOpen ? 'opacity-0' : chromeDark ? 'bg-white' : 'bg-on-surface'
              }`}
            />
            <span
              className={`block h-[1.5px] w-6 transition-all duration-300 ${
                mobileOpen
                  ? '-translate-y-[7.5px] -rotate-45 bg-primary'
                  : chromeDark ? 'bg-white' : 'bg-on-surface'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[55] flex flex-col bg-[#1A1714] px-8 pt-16 pb-12 lg:hidden overflow-y-auto"
          >
            <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/40 to-transparent pointer-events-none" />
            <div className="relative z-10 flex flex-col">
              {NAV_LINKS.map((link, i) => {
                const isActive = pathname === link.href;
                const hasChildren = !!link.children?.length;
                const isExpanded = expandedItems.includes(link.href);

                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.05, ease: "easeOut" }}
                    className="border-b border-white/10 py-3.5 first:pt-0"
                  >
                    <div className="flex items-center gap-4">
                      <Link
                        href={withLocale(link.href, locale)}
                        onClick={() => setMobileOpen(false)}
                        className={`font-headline text-3xl md:text-4xl italic transition-colors leading-tight ${
                          isActive ? 'text-primary' : 'text-stone-200 hover:text-primary'
                        }`}
                      >
                        {navLabel(link)}
                      </Link>
                      {hasChildren && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            toggleExpand(link.href);
                          }}
                          className={`transition-all duration-300 hover:text-primary ${
                            isExpanded ? 'text-primary rotate-180' : 'text-stone-400'
                          }`}
                        >
                          <span aria-hidden="true" className="material-icons-outlined text-2xl font-light">
                            expand_more
                          </span>
                        </button>
                      )}
                    </div>

                    <AnimatePresence>
                      {hasChildren && isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 flex flex-col gap-3 ps-4 border-s border-primary/20">
                            {link.children!.map((child) => (
                              <Link
                                key={child.href}
                                href={withLocale(child.href, locale)}
                                onClick={() => setMobileOpen(false)}
                                className="text-sm tracking-[0.2em] uppercase text-stone-400 hover:text-primary transition-colors py-1"
                              >
                                {childLabel(child)}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-8">
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-stone-300 mb-6 text-center sm:text-start">
                Connect With Us
              </p>
              <div className="flex justify-center sm:justify-start gap-6 sm:gap-8 md:gap-12">
                {SOCIAL_LINKS.map((social, i) => {
                  const Icon = SOCIAL_ICONS_MAP[social.platform as keyof typeof SOCIAL_ICONS_MAP];
                  return (
                    <motion.a
                      key={social.platform}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      className="text-stone-400 hover:text-primary transition-colors flex flex-col items-center gap-2 sm:gap-3 group"
                    >
                      <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full border border-outline-variant/30 flex items-center justify-center group-hover:border-primary transition-colors">
                        {Icon && <Icon className="w-4 h-4 sm:w-6 sm:h-6" />}
                      </div>
                      <span className="text-[10px] sm:text-xs uppercase tracking-widest font-bold opacity-60 group-hover:opacity-100 transition-opacity">
                        {social.label}
                      </span>
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
