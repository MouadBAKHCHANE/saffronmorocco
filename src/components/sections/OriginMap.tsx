'use client';

import Image from 'next/image';
import FadeUp from '@/components/animations/FadeUp';
import FadeIn from '@/components/animations/FadeIn';
import Container from '@/components/layout/Container';
import { IMAGE_URLS } from '@/lib/constants';
import { useT } from '@/i18n/LocaleProvider';

export default function OriginMap() {
  const t = useT();
  return (
    <section className="relative bg-[#2B2927] min-h-[90vh] flex items-center py-20 md:py-24 overflow-hidden">
      {/* No z-index here: a stacking context would stop the map's
          mix-blend-lighten from reaching the gray behind */}
      <div className="relative w-full">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.25fr] gap-12 lg:gap-16 items-center">
          {/* Map Left */}
          {/* Each layer fades on its own. The map's black backdrop is only
              hidden by mix-blend-lighten; fading a shared wrapper would make it
              a stacking context (opacity < 1) and show the black square until
              the fade ends. The blend sits on the fading layer itself so it
              keeps blending with the section gray throughout. */}
          <div className="relative aspect-square lg:aspect-auto lg:h-[70vh]">
            {/* Dark halo so the lightened map reads solid against the flowers */}
            <FadeIn className="absolute -inset-[10%] pointer-events-none">
              <div aria-hidden="true" className="h-full w-full bg-[radial-gradient(closest-side,rgba(3,5,1,0.9),rgba(3,5,1,0.6)_60%,transparent)]" />
            </FadeIn>
            <FadeIn className="absolute inset-0 mix-blend-lighten">
              <Image
                src={IMAGE_URLS.moroccoPremium}
                alt="Premium 3D Map of Morocco highlighting Taliouine"
                fill
                priority
                className="object-contain transform scale-110 transition-transform duration-1000 hover:scale-115"
              />
            </FadeIn>
            {/* Legend/Location Label */}
            <FadeIn className="absolute bottom-10 right-10 text-end border-e border-primary/40 pe-4 py-2">
              <p className="text-[10px] uppercase tracking-[0.4em] text-primary font-bold">{t('origin.originPoint')}</p>
              <h4 className="font-headline text-xl text-white italic">Taliouine</h4>
              <p dir="ltr" className="text-[10px] text-stone-300 mt-1 opacity-60">30.5284° N, 7.8920° W</p>
            </FadeIn>
          </div>

          {/* Text Right - Editorial Layout */}
          <div className="space-y-5 max-w-2xl">
            <div className="space-y-3">
              <FadeUp>
                <div className="inline-flex items-center gap-4">
                  <div className="h-[1px] w-8 bg-primary/40" />
                  <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-primary">
                    {t('origin.overline')}
                  </p>
                </div>
              </FadeUp>

              <FadeUp delay={0.1}>
                <h2 className="font-headline text-4xl md:text-6xl font-light text-white leading-[0.9] tracking-tight whitespace-nowrap">
                  {t('origin.titleCity')} <span className="italic font-light text-primary">{t('origin.titleCountry')}</span>
                </h2>
              </FadeUp>

              <FadeUp delay={0.2}>
                <p className="font-light leading-relaxed text-stone-300 text-sm md:text-base border-s border-primary/30 ps-6">
                  {t('origin.description')}
                </p>
              </FadeUp>
            </div>

            {/* Scientific Data Strip */}
            <FadeUp delay={0.3}>
              <div className="grid grid-cols-2 gap-4 border-y border-white/10 py-4">
                <div className="group/metric">
                  <h5 className="text-sm text-primary uppercase tracking-[0.3em] font-bold mb-1.5 group-hover/metric:translate-x-1 transition-transform">{t('origin.crocineTitle')}</h5>
                  <p className="text-xs uppercase tracking-widest text-white/60 mb-1">{t('origin.crocineSub')}</p>
                  <p className="text-sm text-stone-300 leading-snug font-light">
                    {t('origin.crocineDesc')}
                  </p>
                </div>
                <div className="group/metric">
                  <h5 className="text-sm text-primary uppercase tracking-[0.3em] font-bold mb-1.5 group-hover/metric:translate-x-1 transition-transform">{t('origin.safranalTitle')}</h5>
                  <p className="text-xs uppercase tracking-widest text-white/60 mb-1">{t('origin.safranalSub')}</p>
                  <p className="text-sm text-stone-300 leading-snug font-light">
                    {t('origin.safranalDesc')}
                  </p>
                </div>
              </div>
            </FadeUp>

            {/* Terroir Feature Card */}
            <FadeUp delay={0.4}>
              <div className="relative group overflow-hidden bg-white/5 backdrop-blur-md border border-white/10 p-5 rounded-sm">
                <div className="absolute top-0 end-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl -me-24 -mt-24 transition-all duration-1000 group-hover:bg-primary/10 group-hover:scale-125" />

                <div className="relative z-10 flex items-start gap-4">
                  <div className="w-px h-12 bg-gradient-to-b from-primary to-transparent shrink-0 mt-1" />
                  <div>
                    <h4 className="text-white font-headline text-xl md:text-2xl italic mb-2">{t('origin.terroirTitle')}</h4>
                    <p className="text-white/70 text-xs md:text-sm leading-relaxed font-light max-w-sm">
                      {t('origin.terroirDesc')}
                    </p>
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </Container>
      </div>
    </section>
  );
}
