import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowClockwiseIcon as ArrowClockwise } from "@phosphor-icons/react/dist/ssr/ArrowClockwise";
import { ArrowRightIcon as ArrowRight } from "@phosphor-icons/react/dist/ssr/ArrowRight";

type Mode = "before" | "after";

interface PipelineStep {
  time: string;
  label: string;
  detail: string;
}

const PIPELINE_STEPS: PipelineStep[] = [
  {
    time: "00.18s",
    label: "Lead captured",
    detail: "Edge intake validated · payload normalized",
  },
  {
    time: "00.54s",
    label: "Enriched",
    detail: "Domain + intent scored via Python worker",
  },
  {
    time: "01.20s",
    label: "WhatsApp + Cal.com booked in 1.2s",
    detail: "Instant slot confirmed · CRM record synced",
  },
];

const LEAK_LOGS = [
  {
    tag: "[SLOW]",
    text: "3.8MB unbundled scripts blocking main thread",
  },
  {
    tag: "[DROP]",
    text: "38% mobile visitors exit before hero interactive",
  },
  {
    tag: "[LEAK]",
    text: "Manual WhatsApp replies averaging 4h+ lag",
  },
];

export function LeakDiagnosticPanel() {
  const [mode, setMode] = useState<Mode>("before");
  const [activeSteps, setActiveSteps] = useState<number>(0);
  const [replayNonce, setReplayNonce] = useState<number>(0);

  const loadNumRef = useRef<HTMLSpanElement>(null);
  const dropNumRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (mode === "before") {
      setActiveSteps(0);
      if (reduceMotion) {
        if (loadNumRef.current) loadNumRef.current.textContent = "5.4";
        if (dropNumRef.current) dropNumRef.current.textContent = "38";
        return;
      }
      const proxy = { load: 0.6, drop: 4 };
      const tween = gsap.to(proxy, {
        load: 5.4,
        drop: 38,
        duration: 0.55,
        ease: "power2.out",
        onUpdate: () => {
          if (loadNumRef.current) loadNumRef.current.textContent = proxy.load.toFixed(1);
          if (dropNumRef.current) dropNumRef.current.textContent = Math.round(proxy.drop).toString();
        },
      });
      return () => {
        tween.kill();
      };
    }

    // AFTER: SLOVIK BUILD
    if (reduceMotion) {
      if (loadNumRef.current) loadNumRef.current.textContent = "0.6";
      if (dropNumRef.current) dropNumRef.current.textContent = "4";
      setActiveSteps(3);
      return;
    }

    const proxy = { load: 5.4, drop: 38 };
    const tween = gsap.to(proxy, {
      load: 0.6,
      drop: 4,
      duration: 0.65,
      ease: "expo.out",
      onUpdate: () => {
        if (loadNumRef.current) loadNumRef.current.textContent = proxy.load.toFixed(1);
        if (dropNumRef.current) dropNumRef.current.textContent = Math.round(proxy.drop).toString();
      },
    });

    setActiveSteps(0);
    const t1 = window.setTimeout(() => setActiveSteps(1), 160);
    const t2 = window.setTimeout(() => setActiveSteps(2), 540);
    const t3 = window.setTimeout(() => setActiveSteps(3), 980);

    return () => {
      tween.kill();
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [mode, replayNonce]);

  return (
    <div
      className="flex h-full flex-col justify-between bg-[#ECEAE2]/55 p-5 sm:p-8 lg:p-10"
      aria-label="Interactive leak versus Slovik build diagnostic panel"
    >
      {/* Tactile rocker header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDD9CE] pb-4">
        <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.06em] text-[#64646C] uppercase">
          <span
            className={`h-2 w-2 transition-colors duration-200 ${
              mode === "after" ? "bg-[#E64825]" : "bg-[#64646C]"
            }`}
            aria-hidden="true"
          />
          <span>DIAGNOSTIC BENCH · LIVE SIMULATOR</span>
        </div>

        <div
          role="group"
          aria-label="Diagnostic mode selector"
          className="inline-flex max-w-full flex-wrap border border-[#DDD9CE] bg-[#F4F2EC] p-0.5 font-mono text-[9.5px] sm:flex-nowrap sm:text-[11px]"
        >
          <button
            type="button"
            aria-pressed={mode === "before"}
            onClick={() => setMode("before")}
            className={`cursor-pointer whitespace-nowrap px-2 py-1.5 tracking-[0.02em] transition-all duration-150 sm:px-2.5 sm:tracking-[0.03em] ${
              mode === "before"
                ? "bg-[#0E0E10] text-[#F4F2EC]"
                : "text-[#64646C] hover:text-[#0E0E10]"
            }`}
          >
            [ BEFORE: TYPICAL SITE ]
          </button>
          <button
            type="button"
            aria-pressed={mode === "after"}
            onClick={() => setMode("after")}
            className={`cursor-pointer whitespace-nowrap px-2 py-1.5 tracking-[0.02em] transition-all duration-150 sm:px-2.5 sm:tracking-[0.03em] ${
              mode === "after"
                ? "bg-[#E64825] font-medium text-[#0E0E10]"
                : "text-[#64646C] hover:text-[#0E0E10]"
            }`}
          >
            [ AFTER: SLOVIK BUILD ]
          </button>
        </div>
      </div>

      {/* Telemetry readout strip */}
      <div className="my-6 grid grid-cols-3 divide-x divide-[#DDD9CE] border border-[#DDD9CE] bg-[#F4F2EC]">
        <div className="p-3.5 sm:p-4">
          <div className="font-mono text-[10px] tracking-[0.08em] text-[#64646C] uppercase">
            LOAD SPEED
          </div>
          <div className="mt-1.5 font-mono text-2xl font-medium tracking-[-0.03em] text-[#0E0E10] sm:text-3xl">
            <span ref={loadNumRef}>{mode === "before" ? "5.4" : "0.6"}</span>s
          </div>
        </div>

        <div className="p-3.5 sm:p-4">
          <div className="font-mono text-[10px] tracking-[0.08em] text-[#64646C] uppercase">
            MOBILE DROP
          </div>
          <div className="mt-1.5 font-mono text-2xl font-medium tracking-[-0.03em] text-[#0E0E10] sm:text-3xl">
            <span ref={dropNumRef}>{mode === "before" ? "38" : "4"}</span>%
          </div>
        </div>

        <div className="p-3.5 sm:p-4">
          <div className="font-mono text-[10px] tracking-[0.08em] text-[#64646C] uppercase">
            LEAD OPS
          </div>
          <div
            className={`mt-2 font-mono text-xs font-medium sm:text-sm ${
              mode === "after" ? "text-[#E64825]" : "text-[#64646C]"
            }`}
          >
            {mode === "before" ? "Manual WA" : "1.2s Auto"}
          </div>
        </div>
      </div>

      {/* Pipeline / Diagnostic Trace Area */}
      <div className="border border-[#DDD9CE] bg-[#0E0E10] p-4 font-mono text-xs text-[#F4F2EC] sm:p-5">
        <div className="mb-3 flex items-center justify-between border-b border-[#252529] pb-2.5 text-[10.5px] tracking-[0.06em] text-[#9A9AA2] uppercase">
          <span>
            {mode === "before"
              ? "TRACE // LEAKING FUNNEL AUDIT"
              : "PIPELINE // AUTOMATED CAPTURE STREAM"}
          </span>
          {mode === "after" ? (
            <button
              type="button"
              onClick={() => setReplayNonce((n) => n + 1)}
              className="inline-flex cursor-pointer items-center gap-1 text-[#F4F2EC] transition-colors hover:text-[#E64825]"
            >
              <ArrowClockwise size={12} weight="bold" aria-hidden="true" />
              <span>REPLAY</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setMode("after")}
              className="inline-flex cursor-pointer items-center gap-1 text-[#E64825] transition-opacity hover:opacity-80"
            >
              <span>RUN FIX</span>
              <ArrowRight size={12} weight="bold" aria-hidden="true" />
            </button>
          )}
        </div>

        {mode === "before" ? (
          <ul className="space-y-2.5">
            {LEAK_LOGS.map((entry) => (
              <li
                key={entry.tag}
                className="flex flex-col gap-0.5 text-[11.5px] sm:flex-row sm:items-center sm:gap-3"
              >
                <span className="shrink-0 text-[#9A9AA2]">{entry.tag}</span>
                <span className="text-[#E2DFD7]">{entry.text}</span>
              </li>
            ))}
          </ul>
        ) : (
          <ol className="space-y-2.5" aria-live="polite">
            {PIPELINE_STEPS.map((step, index) => {
              const lit = activeSteps >= index + 1;
              return (
                <li
                  key={step.label}
                  className={`flex flex-col gap-1 transition-all duration-300 sm:flex-row sm:items-baseline sm:justify-between ${
                    lit ? "translate-x-0 opacity-100" : "translate-x-1 opacity-25"
                  }`}
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-[11px] text-[#9A9AA2]">{step.time}</span>
                    <span
                      className={`font-medium ${
                        lit && index === 2 ? "text-[#E64825]" : "text-[#F4F2EC]"
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#9A9AA2]">{step.detail}</span>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </div>
  );
}
