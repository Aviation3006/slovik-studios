import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRightIcon as ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { WORK_PROJECTS, type WorkId, type WorkProject } from "../data/studio";

gsap.registerPlugin(ScrollTrigger);

interface ProjectImageFrameProps {
  project: WorkProject;
  missingIds: Record<string, boolean>;
  onImageError: (id: WorkId) => void;
}

function ProjectMediaContent({
  project,
  missing,
  onError,
}: {
  project: WorkProject;
  missing: boolean;
  onError: () => void;
}) {
  if (missing) {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#0E0E10] p-6 text-[#F4F2EC] sm:p-8">
        <span className="font-mono text-[11px] tracking-[0.06em] text-[#8E8E96] uppercase">
          {project.discipline}
        </span>
        <div>
          <p className="text-2xl font-bold tracking-[-0.03em] sm:text-3xl">
            {project.name}
          </p>
          <p className="mt-2 max-w-[44ch] text-sm leading-relaxed text-[#A2A2AA]">
            {project.summary}
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={project.imageSrc}
      alt={project.imageAlt}
      decoding="async"
      onError={onError}
      className="h-full w-full object-cover object-top"
    />
  );
}

function DesktopShowcaseStage({
  activeId,
  missingIds,
  onImageError,
}: {
  activeId: WorkId;
  missingIds: Record<string, boolean>;
  onImageError: (id: WorkId) => void;
}) {
  const activeProject =
    WORK_PROJECTS.find((p) => p.id === activeId) ?? WORK_PROJECTS[0];

  const stackedImages = (
    <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#DDD9CE] bg-[#ECE9E1]">
      {WORK_PROJECTS.map((project) => {
        const isActive = project.id === activeId;
        return (
          <div
            key={project.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-[opacity,transform] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
              isActive
                ? "z-10 scale-100 opacity-100"
                : "pointer-events-none z-0 scale-[1.018] opacity-0"
            }`}
          >
            <ProjectMediaContent
              project={project}
              missing={Boolean(missingIds[project.id])}
              onError={() => onImageError(project.id)}
            />
          </div>
        );
      })}

      {activeProject.href && (
        <span className="pointer-events-none absolute right-3 bottom-3 z-20 inline-flex items-center gap-1.5 border border-[#DDD9CE]/30 bg-[#0E0E10]/90 px-3 py-1.5 font-mono text-[11px] font-medium text-[#F4F2EC] transition-colors duration-150 group-hover:border-[#E64825] group-hover:bg-[#E64825] group-hover:text-[#0E0E10]">
          <span>Visit Site</span>
          <ArrowUpRight
            size={13}
            weight="bold"
            aria-hidden="true"
            className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      )}
    </div>
  );

  return (
    <div className="border border-[#DDD9CE] bg-[#ECE9E1] p-4 xl:p-6">
      {activeProject.href ? (
        <a
          href={activeProject.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${activeProject.name} live site`}
          className="group block"
        >
          {stackedImages}
        </a>
      ) : (
        stackedImages
      )}
    </div>
  );
}

function MobileProjectStage({
  project,
  missingIds,
  onImageError,
}: ProjectImageFrameProps) {
  const frame = (
    <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#DDD9CE] bg-[#ECE9E1]">
      <ProjectMediaContent
        project={project}
        missing={Boolean(missingIds[project.id])}
        onError={() => onImageError(project.id)}
      />

      {project.href && (
        <span className="pointer-events-none absolute right-2.5 bottom-2.5 z-10 inline-flex items-center gap-1.5 border border-[#DDD9CE]/30 bg-[#0E0E10]/90 px-2.5 py-1 font-mono text-[10.5px] font-medium text-[#F4F2EC]">
          <span>Visit Site</span>
          <ArrowUpRight size={12} weight="bold" aria-hidden="true" />
        </span>
      )}
    </div>
  );

  return (
    <div className="bg-[#ECE9E1] p-3">
      {project.href ? (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${project.name} live site`}
          className="block"
        >
          {frame}
        </a>
      ) : (
        frame
      )}
    </div>
  );
}

export function WorkShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<WorkId>("kaya-fine-jewellery");
  const [mobileOpenId, setMobileOpenId] = useState<WorkId | null>("kaya-fine-jewellery");
  const [missingIds, setMissingIds] = useState<Record<string, boolean>>({});

  function handleImageError(id: WorkId) {
    setMissingIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".work-reveal", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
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
            SELECTED PROJECTS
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

                  {/* Mobile Inline Real-Image Stage */}
                  {isOpenMobile && (
                    <div className="border-t border-[#DDD9CE] lg:hidden">
                      <MobileProjectStage
                        project={project}
                        missingIds={missingIds}
                        onImageError={handleImageError}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Sticky Real-Image Stage (Desktop) */}
          <div className="hidden lg:col-span-7 lg:block lg:border-l lg:border-[#DDD9CE]">
            <div className="sticky top-14 p-8 xl:p-12">
              <DesktopShowcaseStage
                activeId={activeId}
                missingIds={missingIds}
                onImageError={handleImageError}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
