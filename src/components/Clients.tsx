import { useState } from "react";
import { useLang } from "../i18n/LangContext";
import { Reveal } from "./ui/Reveal";
import { resolveMediaUrl } from "../api/client";

function isPlaceholderPartner(name: string): boolean {
  return /^(partner|شريك)\s*0*\d+$/i.test(name.trim());
}

/**
 * 07 OUR CLIENTS — Partner & client showcase from CMS API.
 */
export function Clients() {
  const { siteData, apiStatus } = useLang();
  const clients = siteData?.clients;
  const rawItems = clients?.items ?? [];

  const items = rawItems.filter((client) => {
    const hasLogo = Boolean(client.logo_url && client.logo_url.trim());
    if (hasLogo) return true;
    const name = client.name?.trim() ?? "";
    if (!name || isPlaceholderPartner(name)) return false;
    return true;
  });

  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({});

  if (apiStatus !== "loading" && !clients) return null;

  const gridLayoutClass =
    items.length === 1
      ? "mx-auto max-w-[340px] grid grid-cols-1"
      : items.length === 2
      ? "mx-auto max-w-2xl grid grid-cols-1 sm:grid-cols-2"
      : items.length === 3
      ? "mx-auto max-w-4xl grid grid-cols-1 sm:grid-cols-3"
      : "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4";

  return (
    <section id="clients" className="border-t border-white/10 bg-ink py-16 md:py-24">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        {!clients ? (
          <div className="animate-pulse space-y-8">
            <div className="h-10 w-56 bg-surface-2" />
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="h-28 bg-surface-1" />
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="max-w-2xl">
              {clients.kicker && (
                <span className="caption-3 block text-lime">{clients.kicker}</span>
              )}
              {clients.title && (
                <h2 className="heading-3 mt-2 font-bold text-white">{clients.title}</h2>
              )}
              {clients.subtitle && (
                <p className="body-6 mt-2 text-white/65">{clients.subtitle}</p>
              )}
            </div>

            {items.length > 0 && (
              <div className={`mt-10 gap-4 ${gridLayoutClass}`}>
                {items.map((client, i) => {
                  const logoKey = String(client.id ?? `${client.name}-${i}`);
                  const resolvedLogo = resolveMediaUrl(client.logo_url);
                  const hasLogo = Boolean(resolvedLogo && !failedLogos[logoKey]);

                  const tile = (
                    <div
                      className="group flex h-24 w-full items-center justify-center border border-white/10 bg-white/[0.02] p-5 transition-colors duration-300 hover:border-lime/45 md:h-28"
                      title={client.name}
                    >
                      {hasLogo ? (
                        <img
                          src={resolvedLogo}
                          alt={client.name}
                          loading="lazy"
                          onError={() => {
                            setFailedLogos((prev) => ({ ...prev, [logoKey]: true }));
                          }}
                          className="max-h-12 max-w-[135px] object-contain transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                        />
                      ) : (
                        <span className="title-4 text-center text-white/75 transition-colors duration-300 group-hover:text-lime">
                          {client.name}
                        </span>
                      )}
                    </div>
                  );

                  return (
                    <Reveal key={client.id ?? `${client.name}-${i}`} delay={(i % 4) * 0.04}>
                      {client.website ? (
                        <a
                          href={client.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block rounded-xl"
                        >
                          {tile}
                        </a>
                      ) : (
                        tile
                      )}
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
