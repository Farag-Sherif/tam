import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useLang } from "../i18n/LangContext";
import { BASE_EASE } from "./ui/Reveal";
import type { ProjectItem } from "../api/types";

/**
 * 06 SELECTED WORK — Architectural exhibition portfolio from CMS API.
 */
export function Work() {
  const { c, dir, siteData, apiStatus } = useLang();
  const work = siteData?.work;
  const projects = work?.projects ?? [];

  const [activeTab, setActiveTab] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  const categories = Array.from(
    new Set(projects.map((p) => (p.kicker || "").trim()).filter(Boolean))
  );

  const tabs: { id: string; label: string }[] = [
    { id: "all", label: c.workUi.allTab },
    ...categories.map((cat) => ({ id: cat, label: cat })),
  ];

  const effectiveTab =
    activeTab === "all" || categories.includes(activeTab) ? activeTab : "all";

  const filteredItems =
    effectiveTab === "all"
      ? projects
      : projects.filter((item) => (item.kicker || "").trim() === effectiveTab);

  const openProject = (w: ProjectItem, opener: HTMLButtonElement | null) => {
    openerRef.current = opener;
    setSelectedProject(w);
  };

  const closeProject = () => {
    setSelectedProject(null);
    window.setTimeout(() => openerRef.current?.focus(), 0);
  };

  useEffect(() => {
    if (!selectedProject) return;
    window.setTimeout(() => closeBtnRef.current?.focus(), 0);

    const dialogEl = dialogRef.current;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeProject();
        return;
      }
      if (e.key === "Tab" && dialogEl) {
        const focusables = dialogEl.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  if (apiStatus !== "loading" && !work) return null;

  return (
    <section id="work" className="bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        {!work ? (
          <div className="animate-pulse space-y-8">
            <div className="h-10 w-56 rounded-xl bg-surface-2" />
            <div className="grid gap-8 md:grid-cols-2">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="h-80 rounded-xl bg-surface-1" />
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="flex flex-col justify-between gap-6 border-t border-white/10 pt-10 lg:flex-row lg:items-end">
              <div className="flex items-start gap-5">
                <span className="heading-1 font-bold leading-none text-lime">01</span>
                <div>
                  {work.kicker && (
                    <span className="caption-3 block text-white/55">{work.kicker}</span>
                  )}
                  <h2 className="heading-3 mt-1 font-bold text-white">
                    {work.title ?? c.nav.work}
                  </h2>
                </div>
              </div>

              <div className="flex flex-col items-start gap-4 lg:items-end">
                {work.subtitle && (
                  <p className="body-6 max-w-[46ch] text-white/65">{work.subtitle}</p>
                )}

                {tabs.length > 1 && (
                  <div
                    className="-mx-5 flex items-center gap-2 overflow-x-auto px-5 pb-1 no-scrollbar lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 lg:pb-0"
                    dir={dir}
                  >
                    {tabs.map((tab) => {
                      const isActive = effectiveTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveTab(tab.id)}
                          aria-pressed={isActive}
                          className={`button-xsm shrink-0 whitespace-nowrap px-3 py-1.5 transition-all duration-300 active:scale-[0.98] ${
                            isActive
                              ? "bg-lime text-ink"
                              : "border border-white/15 bg-transparent text-white/70 hover:border-lime/50 hover:text-white"
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Asymmetric 12-col Editorial Grid matching reference */}
            <motion.div
              layout
              className="mt-10 grid grid-cols-1 gap-6 md:mt-12 md:grid-cols-12"
              dir={dir}
            >
              <AnimatePresence mode="popLayout">
                {filteredItems.map((w, idx) => {
                  const isWide = idx % 3 === 0;
                  return (
                    <motion.article
                      layout
                      key={w.slug || `${w.title}-${idx}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.45, delay: (idx % 4) * 0.05, ease: BASE_EASE }}
                      className={`group flex flex-col ${
                        isWide ? "md:col-span-6" : "md:col-span-3"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={(e) => openProject(w, e.currentTarget)}
                        className="w-full text-start focus-visible:outline-2 focus-visible:outline-lime"
                      >
                        <div
                          className={`relative overflow-hidden bg-surface-1 ${
                            isWide ? "aspect-[16/10]" : "aspect-[4/4.2]"
                          }`}
                        >
                          {w.image_url && (
                            <img
                              src={w.image_url}
                              alt={w.title}
                              loading={idx < 3 ? "eager" : "lazy"}
                              onError={(e) => {
                                const img = e.currentTarget as HTMLImageElement;
                                if (!img.src.endsWith("/media/work/hero_main.jpg")) {
                                  img.src = "/media/work/hero_main.jpg";
                                }
                              }}
                              className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                            />
                          )}
                        </div>

                        <div className="mt-3 flex items-baseline justify-between gap-3 border-t border-white/10 pt-3">
                          <div className="min-w-0">
                            <h3 className="title-3 truncate font-semibold text-white transition-colors duration-300 group-hover:text-lime">
                              {w.title}
                            </h3>
                            {(w.kicker || w.category) && (
                              <p className="caption-5 mt-0.5 truncate text-white/55">
                                {w.kicker || w.category}
                              </p>
                            )}
                          </div>
                          <span className="caption-4 shrink-0 text-lime opacity-80 transition-opacity group-hover:opacity-100">
                            {dir === "rtl" ? "←" : "→"}
                          </span>
                        </div>
                      </button>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>

            {/* Next Project Architectural Banner */}
            {(work.next_title || work.next_cta) && (
              <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center">
                <div>
                  {work.next_label && (
                    <span className="caption-3 text-lime">{work.next_label}</span>
                  )}
                  {work.next_title && (
                    <h3 className="heading-4 mt-2 text-white">{work.next_title}</h3>
                  )}
                  {work.next_body && (
                    <p className="body-3 mt-2 max-w-[54ch] text-white/70">{work.next_body}</p>
                  )}
                </div>
                {work.next_cta && (
                  <a
                    href="#contact"
                    className="button-md inline-flex shrink-0 items-center gap-2 bg-lime px-5 py-3 font-bold text-ink transition-all duration-300 hover:bg-lime/90 active:scale-[0.98]"
                  >
                    <span>{work.next_cta}</span>
                    <span aria-hidden="true">{dir === "rtl" ? "←" : "→"}</span>
                  </a>
                )}
              </div>
            )}
          </>
        )}
      </div>

      {/* Accessible Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: BASE_EASE }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
            onClick={closeProject}
          >
            <motion.div
              ref={dialogRef}
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.35, ease: BASE_EASE }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-dialog-title"
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-surface-1 p-5 md:p-8"
              dir={dir}
            >
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeProject}
                className="absolute end-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-ink text-white/85 transition-colors duration-300 hover:border-lime hover:text-lime"
                aria-label={c.workUi.close}
              >
                <span aria-hidden="true">✕</span>
              </button>

              {selectedProject.image_url && (
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-ink">
                  <img
                    src={selectedProject.image_url}
                    alt={selectedProject.title}
                    onError={(e) => {
                      const img = e.currentTarget as HTMLImageElement;
                      if (!img.src.endsWith("/media/work/hero_main.jpg")) {
                        img.src = "/media/work/hero_main.jpg";
                      }
                    }}
                    className="h-full w-full object-contain"
                  />
                </div>
              )}

              <div className="mt-6">
                {selectedProject.kicker && (
                  <span className="caption-3 inline-block rounded-full bg-surface-2 px-3 py-1 text-lime">
                    {selectedProject.kicker}
                  </span>
                )}
                <h3 id="project-dialog-title" className="heading-4 mt-3 text-white">
                  {selectedProject.title}
                </h3>
                {selectedProject.category && (
                  <p className="caption-1 mt-2 text-lime/90">{selectedProject.category}</p>
                )}
                {selectedProject.description && (
                  <p className="body-3 mt-4 border-t border-white/10 pt-4 text-white/75 leading-relaxed">
                    {selectedProject.description}
                  </p>
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <span className="caption-2 text-white/55">{c.workUi.contactSimilar}</span>
                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="button-sm inline-flex items-center gap-2 rounded-lg bg-lime px-4 py-2.5 text-ink transition-colors hover:bg-lime/90"
                >
                  <span>{siteData?.hero?.cta_primary || c.nav.cta}</span>
                  <span aria-hidden="true">{dir === "rtl" ? "←" : "→"}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
