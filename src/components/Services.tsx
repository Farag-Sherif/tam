import { useLang } from "../i18n/LangContext";
import { Reveal } from "./ui/Reveal";

export function Services() {
  const { siteData, apiStatus } = useLang();
  const services = siteData?.services;
  const items = services?.items ?? [];

  if (apiStatus !== "loading" && !services) return null;

  return (
    <section id="services" className="bg-ink py-20 text-white md:py-28">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        {!services ? (
          <div className="animate-pulse space-y-6">
            <div className="h-10 w-64 bg-surface-2" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-16 border-t border-white/10" />
            ))}
          </div>
        ) : (
          <>
            <div className="max-w-2xl">
              {services.kicker && (
                <Reveal>
                  <span className="caption-3 block text-lime">{services.kicker}</span>
                </Reveal>
              )}
              {services.title && (
                <Reveal delay={0.05}>
                  <h2 className="heading-2 mt-2 font-bold text-white">{services.title}</h2>
                </Reveal>
              )}
              {services.subtitle && (
                <Reveal delay={0.1}>
                  <p className="body-3 mt-3 text-white/65 leading-relaxed">
                    {services.subtitle}
                  </p>
                </Reveal>
              )}
            </div>

            {items.length > 0 && (
              <div className="mt-12 border-b border-white/12">
                {items.map((item, i) => {
                  const numStr = String(i + 1).padStart(2, "0");
                  return (
                    <Reveal key={`${item.title}-${i}`} delay={i * 0.04}>
                      <div className="group grid items-baseline gap-4 border-t border-white/12 py-6 transition-colors hover:border-lime/40 md:grid-cols-12 md:gap-8">
                        <div className="flex items-baseline gap-4 md:col-span-5">
                          <span className="caption-3 shrink-0 font-bold text-lime">
                            {numStr}
                          </span>
                          <h3 className="heading-6 font-bold text-white transition-colors group-hover:text-lime">
                            {item.title}
                          </h3>
                        </div>

                        <div className="md:col-span-7">
                          <p className="body-6 text-white/70 leading-relaxed">
                            {item.description}
                          </p>
                          {Array.isArray(item.tags) && item.tags.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-2">
                              {item.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="caption-5 border border-white/10 px-2.5 py-0.5 text-white/55"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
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
