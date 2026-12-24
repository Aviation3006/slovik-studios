import { useEffect, useRef, useState } from "react";
import { ArrowUpRightIcon as ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";

export function AtelierKronoStage() {
  const [time, setTime] = useState<Date>(() => new Date());
  const dialWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const id = window.setInterval(() => setTime(new Date()), 250);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const el = dialWrapRef.current;
    if (!el || typeof window === "undefined") return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduceMotion || coarse) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.setProperty("--tilt-x", `${(-ny * 9).toFixed(2)}deg`);
      el.style.setProperty("--tilt-y", `${(nx * 9).toFixed(2)}deg`);
    };

    const onLeave = () => {
      el.style.setProperty("--tilt-x", "0deg");
      el.style.setProperty("--tilt-y", "0deg");
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const seconds = time.getSeconds() + time.getMilliseconds() / 1000;
  const minutes = time.getMinutes() + seconds / 60;
  const hours = (time.getHours() % 12) + minutes / 60;

  const secDeg = seconds * 6;
  const minDeg = minutes * 6;
  const hrDeg = hours * 30;

  return (
    <div
      ref={dialWrapRef}
      style={{ perspective: "900px" }}
      className="flex h-full flex-col justify-between bg-[#0E0E10] p-5 text-[#F4F2EC] sm:p-7"
    >
      <div className="flex items-center justify-between border-b border-[#25252A] pb-3.5 font-mono text-[11px] text-[#9A9AA2]">
        <span>ATELIER KRONO · REF. 04 CHRONOGRAPH</span>
        <span>0.5s LCP</span>
      </div>

      {/* Precision watchmaker dial */}
      <div className="my-4 flex flex-col items-center justify-center py-2">
        <div
          style={{
            transform: "rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg))",
            transition: "transform 220ms cubic-bezier(0.16, 1, 0.3, 1)",
          }}
          className="relative flex items-center justify-center"
        >
          <svg
            viewBox="0 0 240 240"
            className="h-44 w-44 sm:h-52 sm:w-52"
            role="img"
            aria-label="Live ticking Atelier Krono chronograph dial"
          >
            <circle
              cx="120"
              cy="120"
              r="114"
              fill="#121215"
              stroke="#2C2C32"
              strokeWidth="1.5"
            />
            <circle
              cx="120"
              cy="120"
              r="102"
              fill="none"
              stroke="#25252A"
              strokeWidth="1"
            />

            {/* 60 minute ticks */}
            {Array.from({ length: 60 }).map((_, i) => {
              const isHour = i % 5 === 0;
              return (
                <line
                  key={i}
                  x1="120"
                  y1={isHour ? 22 : 24}
                  x2="120"
                  y2={isHour ? 33 : 29}
                  stroke={isHour ? "#F4F2EC" : "#4E4E56"}
                  strokeWidth={isHour ? "1.6" : "0.9"}
                  transform={`rotate(${i * 6} 120 120)`}
                />
              );
            })}

            {/* Sub-dial */}
            <circle
              cx="120"
              cy="154"
              r="22"
              fill="#0E0E10"
              stroke="#2D2D34"
              strokeWidth="1"
            />
            <line
              x1="120"
              y1="154"
              x2="120"
              y2="136"
              stroke="#E64825"
              strokeWidth="1.2"
              transform={`rotate(${secDeg} 120 154)`}
            />

            {/* Dial markings */}
            <text
              x="120"
              y="86"
              textAnchor="middle"
              fill="#F4F2EC"
              fontSize="9"
              letterSpacing="2.4"
              fontFamily="JetBrains Mono, monospace"
            >
              ATELIER KRONO
            </text>
            <text
              x="120"
              y="98"
              textAnchor="middle"
              fill="#64646C"
              fontSize="6.5"
              letterSpacing="1.6"
              fontFamily="JetBrains Mono, monospace"
            >
              CAL. SL-04
            </text>

            {/* Hour hand */}
            <line
              x1="120"
              y1="128"
              x2="120"
              y2="68"
              stroke="#F4F2EC"
              strokeWidth="3.2"
              strokeLinecap="square"
              transform={`rotate(${hrDeg} 120 120)`}
            />
            {/* Minute hand */}
            <line
              x1="120"
              y1="130"
              x2="120"
              y2="46"
              stroke="#F4F2EC"
              strokeWidth="2"
              strokeLinecap="square"
              transform={`rotate(${minDeg} 120 120)`}
            />
            {/* Sweep second hand */}
            <line
              x1="120"
              y1="142"
              x2="120"
              y2="34"
              stroke="#E64825"
              strokeWidth="1.2"
              transform={`rotate(${secDeg} 120 120)`}
            />
            <circle cx="120" cy="120" r="4" fill="#E64825" />
          </svg>
        </div>

        <p className="mt-3 font-serif text-lg italic tracking-[-0.01em] text-[#D8D5CD]">
          Swiss precision horology, rendered for sub-second mobile conversion.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#25252A] pt-3.5 font-mono text-[11px]">
        <span className="text-[#8E8E96]">HOVER FOR DIAL PARALLAX</span>
        <a
          href="https://atelier-krono.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium text-[#F4F2EC] transition-colors hover:text-[#E64825]"
        >
          <span>atelier-krono.vercel.app</span>
          <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
