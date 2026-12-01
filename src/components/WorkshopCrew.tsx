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

        {/* Bottom Strip: Crew Photo + Crew Details */}
        <Reveal delay={0.12}>
          <div className="mt-12 grid items-center gap-8 border-t border-white/10 pt-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="overflow-hidden bg-surface-1">
                <img
                  src={ws.crewImg}
                  alt={
                    lang === "ar"
                      ? "فريق تام أثناء تركيب الجناح"
                      : "TAM crew installing exhibition booth"
                  }
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover bg-surface-1"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="caption-3 block text-lime">{ws.precisionClaim}</span>
              <h3 className="heading-4 mt-2 font-bold text-white">{ws.crewTitle}</h3>
              <p className="body-6 mt-3 text-white/70 leading-relaxed">{ws.crewText}</p>
              <span className="caption-4 mt-4 inline-block border-s-2 border-lime ps-3 text-white/80">
                {ws.precisionSub}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
