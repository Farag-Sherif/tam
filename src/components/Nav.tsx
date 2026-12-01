import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLang } from "../i18n/LangContext";
import { BASE_EASE } from "./ui/Reveal";

const SECTION_IDS = [
  "about",
  "work",
  "services",
  "journey",
  "workshop",
  "clients",
  "standards",
  "contact",
] as const;

export function Nav() {
  const { c, lang, dir, toggle } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const visibleMap = new Map<string, number>();

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            visibleMap.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
          });
          let bestId = "";
          let bestRatio = 0;
          visibleMap.forEach((ratio, key) => {
            if (ratio > bestRatio) {
              bestRatio = ratio;
              bestId = key;
            }
          });
          if (bestRatio > 0) setActiveId(bestId);
        },
        { threshold: [0.15, 0.4, 0.7], rootMargin: "-15% 0px -35% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const items = [
    ["about", c.nav.about],
    ["work", c.nav.work],
    ["services", c.nav.services],
    ["journey", c.nav.journey],
    ["workshop", c.nav.workshop],
    ["clients", c.nav.clients],
    ["contact", c.nav.contact],
  ] as const;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-lime focus:px-3 focus:py-2 focus:text-ink button-sm"
      >
        {lang === "ar" ? "تخطي إلى المحتوى" : "Skip to content"}
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "border-b border-white/10 bg-ink/90 py-3 backdrop-blur-xl"
            : "border-b border-transparent bg-ink/35 py-4 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-5 md:px-10">
          <a
            href="#top"
            className="flex shrink-0 items-center transition-opacity duration-300 hover:opacity-85"
            aria-label="TAM — Booths & more"
          >
            <img
              src="/brand/logo-alt.png"
              alt="TAM Booths & more"
              className="h-6 w-auto md:h-7"
            />
          </a>

          <nav
            aria-label={lang === "ar" ? "التنقل الرئيسي" : "Main navigation"}
            className="hidden items-center gap-7 xl:flex"
          >
            {items.map(([id, label]) => {
              const isCurrent = activeId === id;
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  aria-current={isCurrent ? "location" : undefined}
                  className={`title-4 relative py-1.5 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isCurrent ? "text-lime" : "text-white/80 hover:text-white"
                  }`}
                >
                  {label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] bg-lime transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isCurrent ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggle}
              className="button-sm rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-lime hover:text-lime active:scale-[0.98]"
              aria-label={`Switch to ${c.meta.langNext}`}
            >
              {c.meta.langLabel}
            </button>

            <a
              href="#contact"
              className="button-sm hidden items-center gap-2 rounded-lg bg-lime px-4 py-2 text-ink transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-lime/90 active:scale-[0.98] md:inline-flex"
            >
              <span>{c.nav.cta}</span>
              <span aria-hidden="true">{dir === "rtl" ? "←" : "→"}</span>
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-white/20 bg-white/5 text-white transition-colors duration-300 hover:border-lime xl:hidden"
              aria-label={c.nav.menu}
              aria-expanded={open}
            >
              <span
                className={`h-0.5 w-4 rounded-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  open ? "translate-y-[4px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-0.5 w-4 rounded-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  open ? "-translate-y-[4px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: BASE_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-ink/95 px-6 pb-8 pt-24 backdrop-blur-2xl xl:hidden"
            dir={dir}
          >
            <nav aria-label={lang === "ar" ? "قائمة الجوال" : "Mobile navigation"} className="grid gap-2">
              {items.map(([id, label], idx) => {
                const delay = Math.min(idx * 0.06, 0.4);
                const isCurrent = activeId === id;
                return (
                  <motion.a
                    key={id}
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
                    animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay, ease: BASE_EASE }}
                    className={`heading-5 flex items-center justify-between border-b border-white/10 py-3.5 transition-colors duration-300 ${
                      isCurrent ? "text-lime" : "text-white/90 hover:text-lime"
                    }`}
                  >
                    <span>{label}</span>
                    <span className="caption-4 text-white/40">{String(idx + 1).padStart(2, "0")}</span>
                  </motion.a>
                );
              })}
            </nav>

            <motion.a
              href="#contact"
              onClick={() => setOpen(false)}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.35, ease: BASE_EASE }}
              className="button-md mt-6 flex items-center justify-center gap-2 rounded-lg bg-lime px-4 py-3 text-ink active:scale-[0.98]"
            >
              <span>{c.nav.cta}</span>
              <span aria-hidden="true">{dir === "rtl" ? "←" : "→"}</span>
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Sticky Bottom Action Dock (< md) */}
      <div
        className="fixed inset-x-4 bottom-3 z-40 flex items-center justify-between gap-2 rounded-2xl border border-white/15 bg-surface-1/92 p-2 backdrop-blur-xl md:hidden"
        dir={dir}
      >
        <a
          href="#work"
          className="button-xsm shrink-0 rounded-xl bg-surface-2 px-3.5 py-2.5 text-white/90 active:scale-[0.98]"
        >
          {c.nav.work}
        </a>
        <a
          href="#contact"
          className="button-sm flex flex-1 items-center justify-center gap-2 rounded-xl bg-lime px-4 py-2.5 text-ink active:scale-[0.98]"
        >
          <span>{c.nav.cta}</span>
          <span aria-hidden="true">{dir === "rtl" ? "←" : "→"}</span>
        </a>
      </div>
    </>
  );
}
