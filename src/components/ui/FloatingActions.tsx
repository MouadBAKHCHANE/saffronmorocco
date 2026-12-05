'use client';
import { useLocale } from '@/i18n/LocaleProvider';
import { withLocale } from '@/i18n/routing';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export default function FloatingActions() {
  const { locale, t } = useLocale();
  // the side tab hugs the page's end edge: right in LTR, left in Arabic
  const slide = locale === 'ar' ? -20 : 20;
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShow(true);
      } else {
        setShow(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {show && (
        <>
          {/* Scroll to Top - Bottom Right */}
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-[100] w-12 h-12 bg-primary/90 backdrop-blur-md rounded-md flex items-center justify-center text-on-primary shadow-2xl hover:bg-primary transition-all group"
            aria-label="Back to top"
          >
            <span aria-hidden="true" className="material-icons-outlined group-hover:-translate-y-1 transition-transform">
              expand_less
            </span>
          </motion.button>

          {/* Contact Button - Middle Right */}
          <motion.div
            initial={{ opacity: 0, x: slide }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: slide }}
            className="fixed top-1/2 -translate-y-1/2 end-0 z-[100] lg:hidden"
          >
            <Link
              href={withLocale("/contact", locale)}
              className="group flex items-center bg-primary border border-primary pe-4 ps-4 py-6 rounded-s-2xl shadow-2xl hover:bg-primary-container transition-all duration-500 group"
            >
              <div className="flex flex-col items-center gap-4">
                <span aria-hidden="true" className="material-icons-outlined text-white">
                  mail
                </span>
                <span className="[writing-mode:vertical-rl] text-[10px] font-bold uppercase tracking-[0.3em] text-white">
                  {t('nav.contact')}
                </span>
              </div>
            </Link>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
