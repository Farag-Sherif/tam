import { useLang } from "../i18n/LangContext";
import { Reveal } from "./ui/Reveal";

/**
 * ABOUT TAM + VISION & MISSION — Full-bleed Lime manifesto section matching reference.
 */
export function About() {
  const { c } = useLang();
  const about = c.about;

  return (
    <section id="about" className="bg-lime pt-20 pb-12 text-ink md:pt-28 md:pb-14">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        {/* Top Split */}
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <Reveal>
              <span className="caption-3 block font-semibold text-ink/70">
                {about.kicker}
              </span>
              <h2 className="heading-2 mt-2 font-bold text-ink">{about.title}</h2>
              <p className="title-2 mt-5 font-medium text-ink/90 leading-relaxed">
                {about.storyP1}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 lg:pt-8">
            <Reveal delay={0.08}>
              <p className="body-3 text-ink/80 leading-relaxed">{about.storyP2}</p>
            </Reveal>
          </div>
        </div>

        {/* Middle Row: Vision & Mission + Large 2022 */}
        <div
          id="vision"
          className="mt-12 grid items-end gap-8 lg:grid-cols-12 lg:gap-12"
        >
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
            <Reveal delay={0.05}>
              <div>
                <h3 className="title-1 font-bold text-ink">{about.visionTitle}</h3>
                <p className="body-6 mt-2 text-ink/80 leading-relaxed">
                  {about.visionText}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div>
                <h3 className="title-1 font-bold text-ink">{about.missionTitle}</h3>
                <p className="body-6 mt-2 text-ink/80 leading-relaxed">
                  {about.missionText}
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end">
            <Reveal delay={0.12}>
              <span className="caption-4 block font-semibold text-ink/70">
                {about.tag}
              </span>
              <div className="mt-1 text-6xl font-bold leading-none tracking-tight text-ink md:text-7xl">
                2022
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
