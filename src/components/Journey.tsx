import { useLang } from "../i18n/LangContext";
import { Reveal } from "./ui/Reveal";

/**
 * METHODOLOGY / JOURNEY — Full-bleed Lime 6-step grid matching reference.
 */
export function Journey() {
  const { siteData, apiStatus } = useLang();
  const journey = siteData?.journey;
  const stages = journey?.stages ?? [];

  if (apiStatus !== "loading" && !journey) return null;

  const totalStr = String(stages.length || 6).padStart(2, "0");

  return (
    <section id="journey" className="bg-lime py-20 text-ink md:py-28">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        {!journey ? (
          <div className="animate-pulse space-y-8">
            <div className="h-12 w-72 bg-ink/10" />
            <div className="grid gap-8 md:grid-cols-3">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-40 border-b-2 border-ink/20" />
              ))}
            </div>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                {journey.kicker && (
                  <Reveal>
                    <span className="caption-3 block font-semibold text-ink/70">
                      {journey.kicker}
                    </span>
                  </Reveal>
                )}
                {journey.title && (
                  <Reveal delay={0.05}>
                    <h2 className="heading-1 mt-2 font-bold text-ink">{journey.title}</h2>
                  </Reveal>
                )}
                {journey.subtitle && (
                  <Reveal delay={0.1}>
                    <p className="body-3 mt-4 text-ink/80 leading-relaxed">
                      {journey.subtitle}
                    </p>
                  </Reveal>
                )}
              </div>

              <Reveal delay={0.12}>
                <div className="text-4xl font-bold leading-none text-ink md:text-5xl">
                  {totalStr}
                </div>
              </Reveal>
            </div>

            {/* 3x2 Grid of Stages with Thick Dark Bottom Borders */}
            {stages.length > 0 && (
              <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {stages.map((stage, idx) => {
                  const stepStr = String(stage.step ?? idx + 1).padStart(2, "0");
                  return (
                    <Reveal key={stage.id ?? `${stepStr}-${idx}`} delay={idx * 0.05}>
                      <div className="flex h-full flex-col justify-between border-b-2 border-ink pb-6">
                        <div>
                          <span className="caption-2 block font-bold text-ink/70">
                            {stepStr}
                          </span>
                          <h3 className="heading-5 mt-3 font-bold text-ink">
                            {stage.heading || stage.title}
                          </h3>
                          <p className="body-6 mt-2.5 text-ink/80 leading-relaxed">
                            {stage.description}
                          </p>
                        </div>

                        {stage.tags && stage.tags.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {stage.tags.map((t, tIdx) => {
                              const name = typeof t === "string" ? t : t.name;
                              return (
                                <span
                                  key={`${name}-${tIdx}`}
                                  className="caption-5 border border-ink/25 px-2 py-0.5 text-ink/80"
                                >
                                  {name}
                                </span>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
