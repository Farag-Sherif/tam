import { useLang } from "../i18n/LangContext";
import { Reveal } from "./ui/Reveal";

/**
 * WHY TAM / STANDARDS — Editorial columns matching reference.
 */
export function Standards() {
  const { siteData, apiStatus } = useLang();
  const standards = siteData?.standards;
  const items = standards?.items ?? [];

  if (apiStatus !== "loading" && !standards) return null;

  const gridCols =
    items.length === 3
      ? "sm:grid-cols-3"
      : items.length === 2
      ? "sm:grid-cols-2"
      : "sm:grid-cols-2 lg:grid-cols-4";

  return (
    <section id="standards" className="bg-ink py-20 text-white md:py-28">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        {!standards ? (
          <div className="animate-pulse space-y-8">
            <div className="h-10 w-56 bg-surface-2" />
            <div className="grid gap-8 sm:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-36 border-t border-white/10 pt-6" />
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="max-w-2xl">
              {standards.kicker && (
                <Reveal>
                  <span className="caption-3 block text-lime">{standards.kicker}</span>
                </Reveal>
              )}
              {standards.title && (
                <Reveal delay={0.05}>
                  <h2 className="heading-2 mt-2 font-bold text-white">{standards.title}</h2>
                </Reveal>
              )}
              {standards.subtitle && (
                <Reveal delay={0.1}>
                  <p className="body-3 mt-3 text-white/65 leading-relaxed">
                    {standards.subtitle}
                  </p>
                </Reveal>
              )}
            </div>

            {items.length > 0 && (
              <div className={`mt-12 grid grid-cols-1 gap-8 md:gap-12 ${gridCols}`}>
                {items.map((s, i) => (
                  <Reveal
                    key={s.id ?? `${s.number}-${i}`}
                    delay={i * 0.05}
                    className="border-t border-white/15 pt-6"
                  >
                    <div className="group">
                      <div className="flex items-baseline gap-3">
                        <span className="caption-3 font-bold text-lime">{s.number}</span>
                        <h3 className="title-2 font-bold text-white transition-colors duration-300 group-hover:text-lime">
                          {s.title}
                        </h3>
                      </div>
                      <p className="body-6 mt-3 text-white/65 leading-relaxed">
                        {s.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
