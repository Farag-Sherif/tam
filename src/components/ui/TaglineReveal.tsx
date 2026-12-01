import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { useLang } from "../../i18n/LangContext";

/**
 * Mandatory Tagline Reveal section (B11).
 */
export function TaglineReveal() {
  const { lang } = useLang();
  const reduce = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeCount, setActiveCount] = useState<number>(0);

  const lines =
    lang === "ar"
      ? [
          "صُمّم ليبرز في كل قاعة عرض.",
          "نُشرف على كل لوح خشبي وكل تفصيلة إضاءة",
          "داخل ورشتنا الخاصة حتى لحظة الافتتاح.",
        ]
      : [
          "Built to stand out on every show floor.",
          "From raw timber and steel in our workshop",
          "to a finished stand ready for opening morning.",
        ];

  const words = lines.join(" ").split(/\s+/).filter(Boolean);

  useEffect(() => {
    if (reduce) return;

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.82;
      const end = vh * 0.28;
      const raw = (start - rect.top) / Math.max(1, start - end);
      const clamped = Math.max(0, Math.min(1, raw));
      const count = Math.round(clamped * words.length);
      setActiveCount(count);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduce, words.length]);

  return (
    <section
      aria-label={lang === "ar" ? "فلسفة العمل" : "Craft philosophy"}
      className="bg-surface-1 py-24 md:py-32"
    >
      <div ref={containerRef} className="mx-auto max-w-[1360px] px-5 md:px-10">
        <div className="max-w-[760px]">
          <p className="heading-2 text-white">
            {words.map((word, idx) => {
              const isLit = reduce || idx < activeCount;
              return (
                <span
                  key={`${word}-${idx}`}
                  className={`inline-block transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isLit ? "opacity-100" : "opacity-25"
                  }`}
                >
                  {word}
                  {idx < words.length - 1 ? "\u00A0" : ""}
                </span>
              );
            })}
          </p>
        </div>
      </div>
    </section>
  );
}
