import { useState, useEffect, useMemo } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLang } from "../i18n/LangContext";
import { BASE_EASE, Reveal } from "./ui/Reveal";
import { Marquee } from "./ui/Marquee";

interface UnifiedSlide {
  imageUrl: string;
  badge?: string;
  title?: string;
  subtitle?: string;
}

const SLIDE_DURATION_MS = 5500;

export function Hero() {
  const { c, lang, dir, siteData, apiStatus, refreshSite } = useLang();
  const hero = siteData?.hero;
  const reduce = useReducedMotion();

  const stats = useMemo(() => hero?.stats ?? [], [hero?.stats]);
  const checks = useMemo(() => hero?.checks ?? [], [hero?.checks]);

  const heroSlides = useMemo<UnifiedSlide[]>(() => {
    const list: UnifiedSlide[] = [];
    const seen = new Set<string>();

    (hero?.slides ?? []).forEach((slide) => {
      if (slide.type === "image" && slide.media_url && !seen.has(slide.media_url)) {
        seen.add(slide.media_url);
        list.push({
          imageUrl: slide.media_url,
          title: slide.caption || undefined,
        });
      }
    });

    (hero?.cards ?? []).forEach((card) => {
      if (card.image_url && !seen.has(card.image_url)) {
        seen.add(card.image_url);
        list.push({
          imageUrl: card.image_url,
          badge: card.badge,
          title: card.title,
          subtitle: card.subtitle,
        });
      }
    });

    if (list.length === 0) {
      list.push(
        { imageUrl: "/media/work/hero_main.jpg" },
        { imageUrl: "/media/profile/tam_flagship_booth.jpg" },
        { imageUrl: "/media/profile/project_aman_finished.jpg" }
      );
    }

    return list;
  }, [hero?.cards, hero?.slides]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const safeIndex = heroSlides.length > 0 ? activeIndex % heroSlides.length : 0;
  const currentSlide = heroSlides[safeIndex];

  useEffect(() => {
    if (isPaused || heroSlides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroSlides.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, heroSlides.length]);

  const titleLines = useMemo(() => {
    if (!hero?.title) return [];
    return hero.title
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
  }, [hero?.title]);

  const tickerItems = useMemo(() => {
    const items: string[] = [];
    if (siteData?.news?.length) {
      siteData.news.forEach((n) => {
        if (n.title) items.push(n.title);
      });
    }
    if (siteData?.footer?.brandline) {
      items.push(siteData.footer.brandline);
    }
    if (checks.length) {
      checks.forEach((ch) => items.push(ch));
    }
    if (items.length === 0) {
      items.push(
        lang === "ar"
          ? "تصميم وتصنيع أجنحة المعارض · ورشة خاصة · تركيب وفك وتخزين"
          : "Exhibition Booths & Display Solutions · In-House Workshop · Turnkey Delivery"
      );
    }
    return items;
  }, [siteData?.news, siteData?.footer?.brandline, checks, lang]);

  const showcaseImage =
    hero?.cards?.[0]?.image_url ||
    heroSlides[1]?.imageUrl ||
    "/media/profile/tam_flagship_booth.jpg";

  const localizeCardField = (value: string | undefined, arFallback: string) => {
    if (!value) return undefined;
    if (lang === "ar" && !/[\u0600-\u06FF]/.test(value)) {
      return arFallback;
    }
    return value;
  };

  const showcaseCard = hero?.cards?.[0];
  const showcaseBadge =
    localizeCardField(showcaseCard?.badge, "جناح مخصص · طابقين") ||
    hero?.card_label ||
    (lang === "ar" ? "جناح تام الرئيسي" : "TAM Flagship Booth");
  const showcaseTitle =
    localizeCardField(showcaseCard?.title, "جناح رئيسي — إضاءة معمارية متكاملة") ||
    c.workshop.precisionClaim;
  const showcaseSubtitle =
    localizeCardField(showcaseCard?.subtitle, "120 م² · تصنيع داخل ورشة تام") ||
    hero?.checks?.[1];

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };
  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % heroSlides.length);
  };

  return (
    <div id="top" className="bg-ink text-white">
      {/* Top Bar Spacer + Small Lime Kicker */}
      <div className="pt-20 md:pt-24">
        {(hero?.eyebrow || hero?.brand_tag) && (
          <div className="mx-auto max-w-[1360px] px-5 pb-3 md:px-10">
            <span className="caption-3 text-lime">
              {hero.eyebrow || hero.brand_tag}
            </span>
          </div>
        )}
      </div>

      {/* Full-Width Hero Stage */}
      <section
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative w-full overflow-hidden bg-surface-1"
      >
        <div className="relative h-[48vh] min-h-[340px] w-full md:h-[68vh] md:min-h-[500px]">
          <AnimatePresence initial={false} mode="sync">
            {currentSlide && (
              <motion.div
                key={`hero-slide-${currentSlide.imageUrl}-${safeIndex}`}
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
                animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  opacity: { duration: 0.75, ease: BASE_EASE },
                  scale: { duration: 5.5, ease: BASE_EASE },
                }}
                className="absolute inset-0"
              >
                <img
                  src={currentSlide.imageUrl}
                  alt={currentSlide.title || "TAM Exhibition Booth"}
                  onError={(e) => {
                    const img = e.currentTarget as HTMLImageElement;
                    if (!img.src.endsWith("/media/work/hero_main.jpg")) {
                      img.src = "/media/work/hero_main.jpg";
                    }
                  }}
                  className="h-full w-full object-cover"
                />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/35" />

          {heroSlides.length > 1 && (
            <div className="absolute inset-x-0 bottom-4 z-10 mx-auto flex max-w-[1360px] items-center justify-between px-5 md:px-10">
              <div className="flex items-center gap-1.5">
                {heroSlides.map((_, idx) => (
                  <button
                    key={`dot-${idx}`}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-1.5 transition-all duration-300 ${
                      idx === safeIndex
                        ? "w-7 bg-lime"
                        : "w-2 bg-white/40 hover:bg-white/70"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={lang === "ar" ? "السابق" : "Previous"}
                  className="flex h-8 w-8 items-center justify-center border border-white/25 bg-ink/75 text-white backdrop-blur-sm transition-colors hover:border-lime hover:text-lime"
                >
                  <span aria-hidden="true">{dir === "rtl" ? "→" : "←"}</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={lang === "ar" ? "التالي" : "Next"}
                  className="flex h-8 w-8 items-center justify-center border border-white/25 bg-ink/75 text-white backdrop-blur-sm transition-colors hover:border-lime hover:text-lime"
                >
                  <span aria-hidden="true">{dir === "rtl" ? "←" : "→"}</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Full-Width Lime Ticker Bar */}
        <div className="w-full bg-lime py-3 text-ink">
          <Marquee
            items={tickerItems}
            speed={50}
            className="text-ink"
            itemClassName="title-4 font-bold tracking-wide text-ink"
          />
        </div>
      </section>

      {/* Hero Editorial Split */}
      <section className="mx-auto max-w-[1360px] px-5 py-14 md:px-10 md:py-20">
        {apiStatus === "error" && !hero ? (
          <div className="border border-white/15 bg-surface-1 p-6">
            <p className="body-3 text-white/80">{c.apiUi.errorTitle}</p>
            <button
              type="button"
              onClick={refreshSite}
              className="button-sm mt-4 bg-lime px-4 py-2 text-ink"
            >
              {c.apiUi.retry}
            </button>
          </div>
        ) : (
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Start Column: Big Display Headline */}
            <div className="lg:col-span-6">
              {!hero ? (
                <div className="animate-pulse space-y-3">
                  <div className="h-12 w-3/4 bg-surface-2" />
                  <div className="h-12 w-2/3 bg-surface-2" />
                </div>
              ) : (
                <Reveal>
                  <h1
                    className={`heading-1 font-bold text-white ${
                      lang === "ar" ? "leading-[1.5]" : "leading-[1.15]"
                    }`}
                  >
                    {titleLines.map((line, i) => (
                      <span key={i} className="block">
                        {line}
                      </span>
                    ))}
                  </h1>
                </Reveal>
              )}
            </div>

            {/* End Column: Body + CTAs */}
            <div className="lg:col-span-5 lg:col-start-8">
              {hero?.body && (
                <Reveal delay={0.06}>
                  <p className="body-3 text-white/75 leading-relaxed">{hero.body}</p>
                </Reveal>
              )}

              <Reveal delay={0.12}>
                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <a
                    href="#contact"
                    className="button-sm inline-flex items-center gap-2.5 bg-lime px-6 py-3 font-bold text-ink transition-all duration-300 hover:bg-lime/90 active:scale-[0.98]"
                  >
                    <span>{hero?.cta_primary || c.nav.cta}</span>
                    <span aria-hidden="true">{dir === "rtl" ? "←" : "→"}</span>
                  </a>

                  {hero?.cta_secondary && (
                    <a
                      href="#work"
                      className="button-sm inline-flex items-center gap-2 text-white/80 transition-colors hover:text-lime"
                    >
                      <span>{hero.cta_secondary}</span>
                    </a>
                  )}
                </div>
              </Reveal>

              {stats.length > 0 && (
                <Reveal delay={0.16}>
                  <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-5">
                    {stats.slice(0, 3).map((st, idx) => (
                      <div key={st.id ?? idx}>
                        <div className="heading-5 font-bold text-lime">{st.number}</div>
                        <div className="caption-5 mt-1 text-white/60">{st.label}</div>
                      </div>
                    ))}
                  </div>
                </Reveal>
              )}
            </div>
          </div>
        )}

        {/* Sub-headline & Tagline Row */}
        <div className="mt-14 flex flex-col justify-between gap-6 border-t border-white/10 pt-10 md:flex-row md:items-end">
          <div>
            <h2 className="heading-3 font-bold text-white">
              {hero?.kicker || c.workshop.precisionClaim}
            </h2>
            <p className="body-6 mt-2 text-white/65">
              {checks[0] || c.workshop.precisionSub}
            </p>
          </div>
          <a
            href="#news"
            className="caption-3 shrink-0 text-lime transition-opacity hover:opacity-80"
          >
            {c.newsUi.kicker}
          </a>
        </div>

        {/* Showcase Intro */}
        <div className="mt-14 border-t border-white/10 pt-12">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="caption-3 block text-lime">
                {showcaseBadge}
              </span>
              <h2 className="heading-2 mt-2 font-bold text-white">
                {showcaseTitle}
              </h2>
              {showcaseSubtitle && (
                <p className="body-6 mt-2 max-w-[54ch] text-white/65">
                  {showcaseSubtitle}
                </p>
              )}
            </div>
            <span className="caption-5 text-white/45">
              {hero?.card_label || (lang === "ar" ? "جناح تام الرئيسي" : "TAM Flagship Booth")}
            </span>
          </div>

          {/* Full-width Flagship Booth Showcase Image */}
          <Reveal delay={0.08}>
            <div className="mt-8 overflow-hidden bg-surface-1">
              <img
                src={showcaseImage}
                alt={showcaseTitle || "TAM Exhibition Booth"}
                onError={(e) => {
                  const img = e.currentTarget as HTMLImageElement;
                  if (!img.src.endsWith("/media/profile/tam_flagship_booth.jpg")) {
                    img.src = "/media/profile/tam_flagship_booth.jpg";
                  }
                }}
                className="aspect-[16/9] w-full object-cover md:aspect-[21/9]"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
