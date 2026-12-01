import { Reveal } from "./ui/Reveal";
import { useLang } from "../i18n/LangContext";

export function Glance() {
  const { siteData, apiStatus } = useLang();
  const glance = siteData?.glance;
  const items = glance?.items ?? [];

  if (apiStatus !== "loading" && !glance) return null;

  return (
    <section id="glance" className="bg-lime pb-20 pt-4 text-ink md:pb-24">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        {!glance ? (
          <div className="animate-pulse border-t border-ink/20 pt-8">
            <div className="grid gap-8 md:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-24 bg-ink/10" />
              ))}
            </div>
          </div>
        ) : (
          <div className="border-t border-ink/25 pt-10">
            {glance.kicker && (
              <Reveal>
                <span className="caption-3 mb-6 block font-semibold text-ink/70">
                  {glance.kicker}
                </span>
              </Reveal>
            )}

            {items.length > 0 && (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12">
                {items.map((item, i) => (
                  <Reveal key={`${item.number}-${i}`} delay={i * 0.06}>
                    <div>
                      <div className="heading-3 font-bold text-ink">{item.number}</div>
                      <h3 className="title-2 mt-2 font-bold text-ink">{item.title}</h3>
                      <p className="body-6 mt-1.5 text-ink/75 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
