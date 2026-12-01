import { useLang } from "../i18n/LangContext";
import { Reveal } from "./ui/Reveal";

/**
 * WORKSHOP & CREW — Split editorial layout matching reference.
 */
export function WorkshopCrew() {
  const { c, lang } = useLang();
  const ws = c.workshop;

  return (
    <section id="workshop" className="border-t border-white/10 bg-ink py-20 text-white md:py-28">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        {/* Top Split: Text on Start, Workshop Photo on End */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <span className="caption-3 block text-lime">{ws.kicker}</span>
              <h2 className="heading-2 mt-2 font-bold text-white">{ws.title}</h2>
              <p className="title-3 mt-3 text-white/85">{ws.lead}</p>
              <p className="body-6 mt-5 text-white/65 leading-relaxed">
                {ws.workshopText}
              </p>
              <span className="caption-4 mt-5 inline-block text-lime/90">
                {ws.stripTitle}
              </span>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="overflow-hidden bg-surface-1">
                <img
                  src={ws.workshopImg}
                  alt={lang === "ar" ? "أعمال النجارة في ورشة تام" : "Carpentry in TAM workshop"}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>

        {/* Bottom Strip: Small Crew Photo + Lime Badge + Crew Details */}
        <Reveal delay={0.12}>
          <div className="mt-12 grid items-center gap-6 border-t border-white/10 pt-8 md:grid-cols-12">
            <div className="flex items-center gap-4 md:col-span-5">
              <div className="h-20 w-32 shrink-0 overflow-hidden bg-surface-1">
                <img
                  src={ws.crewImg}
                  alt={
                    lang === "ar"
                      ? "فريق تام أثناء تركيب الجناح"
                      : "TAM crew installing exhibition booth"
                  }
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex h-20 w-24 shrink-0 items-center justify-center bg-lime p-2 text-center">
                <span className="caption-4 font-bold leading-tight text-ink">
                  {ws.precisionClaim}
                </span>
              </div>
            </div>

            <div className="md:col-span-7">
              <h3 className="title-2 font-bold text-white">{ws.crewTitle}</h3>
              <p className="body-6 mt-1.5 text-white/65 leading-relaxed">{ws.crewText}</p>
              <span className="caption-5 mt-1 block text-lime/80">{ws.precisionSub}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
