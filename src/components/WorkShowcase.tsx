import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRightIcon as ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { WORK_PROJECTS, type WorkId } from "../data/studio";
import { LogicGuardStage } from "./stages/LogicGuardStage";
import { AtelierKronoStage } from "./stages/AtelierKronoStage";
import { SwasthyaSyncStage } from "./stages/SwasthyaSyncStage";
import { AutomationEngineStage } from "./stages/AutomationEngineStage";

gsap.registerPlugin(ScrollTrigger);

function renderProjectStage(id: WorkId) {
  switch (id) {
    case "logicguard":
      return <LogicGuardStage />;
    case "atelier-krono":
      return <AtelierKronoStage />;
    case "swasthyasync":
      return <SwasthyaSyncStage />;
    case "automation-engine":
      return <AutomationEngineStage />;
  }
}

export function WorkShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<WorkId>("logicguard");
  const [mobileOpenId, setMobileOpenId] = useState<WorkId | null>("logicguard");

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".work-reveal", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="selected-work-heading"
      className="relative z-10 scroll-mt-14 border-b border-[#DDD9CE]"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Architectural top index bar */}
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#DDD9CE] px-5 py-6 sm:px-8 lg:px-12">
          <h2
            id="selected-work-heading"
            className="text-3xl font-bold tracking-[-0.04em] text-[#0E0E10] sm:text-4xl lg:text-5xl"
          >
            Selected{" "}
            <em className="pr-[0.05em] font-serif font-normal italic tracking-[-0.02em]">
              Work
            </em>
          </h2>
          <span className="font-mono text-[11px] tracking-[0.08em] text-[#64646C] uppercase">
            SHIPPED SYSTEMS · INTERACTIVE PREVIEW
          </span>
        </div>

        {/* 2-Column Sticky Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Typographic Index Rows */}
          <div className="divide-y divide-[#DDD9CE] lg:col-span-5">
            {WORK_PROJECTS.map((project) => {
              const isActiveDesktop = activeId === project.id;
              const isOpenMobile = mobileOpenId === project.id;

              return (
                <div
                  key={project.id}
                  onMouseEnter={() => setActiveId(project.id)}
                  className={`work-reveal transition-colors duration-150 ${
                    isActiveDesktop ? "lg:bg-[#ECEAE2]/55" : "lg:hover:bg-[#ECEAE2]/30"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpenMobile}
                    onClick={() => {
                      setActiveId(project.id);
                      setMobileOpenId((curr) =>
                        curr === project.id ? null : project.id
                      );
                    }}
                    className="w-full cursor-pointer px-5 py-6 text-left sm:px-8 lg:px-12 lg:py-8"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.06em] text-[#64646C] uppercase">
                          <span
                            className={
                              isActiveDesktop ? "text-[#E64825]" : "text-[#64646C]"
                            }
                          >
                            [{project.index}]
                          </span>
                          <span>{project.discipline}</span>
                        </div>

                        <h3 className="mt-2.5 text-2xl leading-[1.05] font-bold tracking-[-0.03em] text-[#0E0E10] sm:text-3xl">
                          {project.name}
                        </h3>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`mt-1 font-mono text-xs transition-colors ${
                          isActiveDesktop
                            ? "text-[#E64825]"
                            : "text-[#64646C]"
                        }`}
                      >
                        <span className="hidden lg:inline">
                          {isActiveDesktop ? "ACTIVE" : "VIEW"}
                        </span>
                        <span className="lg:hidden">
                          {isOpenMobile ? "−" : "+"}
                        </span>
                      </span>
                    </div>

                    <p className="mt-3 max-w-[44ch] text-sm leading-relaxed text-[#64646C]">
                      {project.summary}
                    </p>

                    {project.badges && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {project.badges.map((badge) => (
                          <span
                            key={badge}
                            className="border border-[#DDD9CE] bg-[#F4F2EC] px-2 py-0.5 font-mono text-[10px] tracking-[0.04em] text-[#0E0E10] uppercase"
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    )}
                  </button>

                  {project.href && (
                    <div className="px-5 pb-5 sm:px-8 lg:px-12">
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#0E0E10] transition-colors hover:text-[#E64825]"
                      >
                        <span>{project.displayLink}</span>
                        <ArrowUpRight
                          size={13}
                          weight="bold"
                          aria-hidden="true"
                          className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </a>
                    </div>
                  )}

                  {/* Mobile Inline Live Stage */}
                  {isOpenMobile && (
                    <div className="border-t border-[#DDD9CE] lg:hidden">
                      {renderProjectStage(project.id)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Sticky Live Visual Stage (Desktop) */}
          <div className="hidden lg:col-span-7 lg:block lg:border-l lg:border-[#DDD9CE]">
            <div className="sticky top-14 min-h-[540px] p-8 xl:p-12">
              <div className="h-[520px] border border-[#0E0E10]">
                {renderProjectStage(activeId)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
