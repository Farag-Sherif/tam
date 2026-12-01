import { Reveal } from "./Reveal";

export function SectionHead({
  kicker,
  index,
  title,
  lead,
  align = "start",
}: {
  kicker: string;
  index?: string;
  title: string;
  lead?: string;
  align?: "start" | "center";
}) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-[680px] text-center" : "max-w-[680px]"}>
      <Reveal>
        <div
          className={`inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface-1 px-3 py-1 ${
            centered ? "justify-center" : ""
          }`}
        >
          {index && <span className="caption-3 text-lime">{index}</span>}
          {index && kicker && <span className="h-1 w-1 rounded-full bg-white/30" aria-hidden="true" />}
          {kicker && <span className="caption-4 text-white/75">{kicker}</span>}
        </div>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="heading-3 mt-4 text-white">{title}</h2>
      </Reveal>
      {lead ? (
        <Reveal delay={0.12}>
          <p className={`body-3 mt-3 text-white/65 ${centered ? "mx-auto" : ""}`}>
            {lead}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
