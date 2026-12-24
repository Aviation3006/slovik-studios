import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRightIcon as ArrowRight } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { CAPABILITY_SPECS, ENGAGEMENT_CADENCE } from "../data/studio";

gsap.registerPlugin(ScrollTrigger);

export function CapabilitiesSpec() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredSpec, setHoveredSpec] = useState<string | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".spec-row-reveal", {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 82%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      aria-labelledby="capabilities-heading"
      className="relative z-10 scroll-mt-14 border-b border-[#DDD9CE]"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Header Strip */}
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#DDD9CE] px-5 py-6 sm:px-8 lg:px-12">
          <h2
            id="capabilities-heading"
            className="text-3xl font-bold tracking-[-0.04em] text-[#0E0E10] sm:text-4xl lg:text-5xl"
          >
            Capabilities{" "}
            <em className="pr-[0.05em] font-serif font-normal italic tracking-[-0.02em]">
              Spec Sheet
            </em>
          </h2>
          <span className="font-mono text-[11px] tracking-[0.08em] text-[#64646C] uppercase">
            FIXED-SCOPE ENGINEERING · ZERO HOURLY BLOAT
          </span>
        </div>

        {/* Horizontal Split Rows (Zero Cards) */}
        <div className="divide-y divide-[#DDD9CE]">
          {CAPABILITY_SPECS.map((spec) => {
            const active = hoveredSpec === spec.roman;
            return (
              <div
                key={spec.roman}
                onMouseEnter={() => setHoveredSpec(spec.roman)}
                onMouseLeave={() => setHoveredSpec(null)}
                className={`spec-row-reveal grid grid-cols-1 transition-colors duration-200 lg:grid-cols-12 ${
                  active ? "bg-[#ECEAE2]/75" : "hover:bg-[#ECEAE2]/55"
                }`}
              >
                {/* Left Identity & Turnaround */}
                <div className="flex flex-col justify-between gap-6 px-5 py-8 sm:px-8 lg:col-span-5 lg:px-12 lg:py-12">
                  <div>
                    <div className="flex items-center justify-between gap-3 font-mono text-xs tracking-[0.08em] uppercase">
                      <span className="text-[#E64825]">{spec.roman}</span>
                      <span className="text-[#64646C]">{spec.turnaround}</span>
                    </div>

                    <h3 className="mt-4 text-2xl leading-[1.08] font-bold tracking-[-0.03em] text-[#0E0E10] sm:text-3xl lg:text-4xl">
                      {spec.title}
                    </h3>

                    <p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-[#64646C] sm:text-base">
                      {spec.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 font-mono text-[10.5px] text-[#64646C]">
                    {spec.stackTags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-[#DDD9CE] px-2 py-0.5 uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Hardware Spec Deliverable Matrix */}
                <div className="flex flex-col justify-between border-t border-[#DDD9CE] px-5 py-8 sm:px-8 lg:col-span-7 lg:border-t-0 lg:border-l lg:border-[#DDD9CE] lg:px-12 lg:py-12">
                  <div>
                    <div className="mb-4 font-mono text-[10.5px] tracking-[0.08em] text-[#64646C] uppercase">
                      DELIVERABLE SPECIFICATION
                    </div>

                    <ul className="divide-y divide-[#DDD9CE] border-y border-[#DDD9CE]">
                      {spec.deliverables.map((item, i) => (
                        <li
                          key={item}
                          className="flex items-center justify-between gap-4 py-3 text-sm text-[#0E0E10] sm:text-[15px]"
                        >
                          <span>{item}</span>
                          <span className="font-mono text-[10.5px] text-[#64646C]">
                            0{i + 1}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <span className="font-mono text-[11px] text-[#64646C] uppercase">
                      100% CODE OWNERSHIP
                    </span>
                    <a
                      href="#contact"
                      className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E0E10] transition-colors hover:text-[#E64825]"
                    >
                      <span>Scope this sprint</span>
                      <ArrowRight
                        size={14}
                        weight="bold"
                        aria-hidden="true"
                        className="transition-transform duration-150 group-hover:translate-x-1 group-hover:text-[#E64825]"
                      />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sharp Inline 3-Step Cadence Strip (Zero Cards) */}
        <div className="border-t border-[#DDD9CE] bg-[#ECEAE2]/40 px-5 py-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs tracking-[0.04em] text-[#0E0E10] sm:text-sm">
            {ENGAGEMENT_CADENCE.map((step, index) => (
              <span key={step} className="inline-flex items-center gap-4">
                <span className="font-medium">{step}</span>
                {index < ENGAGEMENT_CADENCE.length - 1 && (
                  <span className="text-[#E64825]" aria-hidden="true">
                    →
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
