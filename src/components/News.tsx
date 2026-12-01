import { useLang } from "../i18n/LangContext";
import { Reveal } from "./ui/Reveal";

/**
 * Latest TAM News & Announcements served dynamically from GET /api/v1/site (`news`).
 */
export function News() {
  const { c, dir, siteData, apiStatus } = useLang();
  const news = siteData?.news ?? [];

  if (apiStatus !== "loading" && news.length === 0) return null;

  const gridCols =
    news.length === 1
      ? "grid-cols-1"
      : news.length === 2
      ? "grid-cols-1 md:grid-cols-2"
      : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  return (
    <section id="news" className="border-t border-white/10 bg-ink py-16 md:py-24">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        {!siteData ? (
          <div className="animate-pulse space-y-6">
            <div className="h-8 w-44 bg-surface-2" />
            <div className="grid gap-8 md:grid-cols-2">
              {[0, 1].map((i) => (
                <div key={i} className="h-44 border-t border-white/10 pt-6" />
              ))}
            </div>
          </div>
        ) : (
          <>
            <div>
              <span className="caption-3 block text-lime">{c.newsUi.kicker}</span>
              <h2 className="heading-3 mt-2 font-bold text-white">{c.newsUi.title}</h2>
            </div>

            <div className={`mt-12 grid gap-10 ${gridCols}`}>
              {news.map((item, i) => (
                <Reveal key={item.id ?? `${item.title}-${i}`} delay={i * 0.05}>
                  <article className="group flex h-full flex-col justify-between border-t border-white/15 pt-6">
                    <div>
                      <time
                        dateTime={item.date}
                        dir="ltr"
                        className="caption-4 inline-block text-lime"
                      >
                        {item.date}
                      </time>
                      <h3 className="heading-5 mt-3 text-white transition-colors duration-300 group-hover:text-lime">
                        {item.title}
                      </h3>
                      <p className="body-6 mt-3 text-white/70 leading-relaxed">{item.excerpt}</p>
                    </div>

                    {item.link && (
                      <div className="mt-6">
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="button-xsm inline-flex items-center gap-1.5 text-lime transition-opacity duration-300 hover:opacity-80"
                        >
                          <span>{c.newsUi.readMore}</span>
                          <span aria-hidden="true">{dir === "rtl" ? "←" : "↗"}</span>
                        </a>
                      </div>
                    )}
                  </article>
                </Reveal>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
