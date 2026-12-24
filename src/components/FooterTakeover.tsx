import { useEffect, useRef, useState } from "react";
import { ArrowUpRightIcon as ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { CheckIcon as Check } from "@phosphor-icons/react/dist/ssr/Check";
import { CopySimpleIcon as CopySimple } from "@phosphor-icons/react/dist/ssr/CopySimple";
import { STUDIO_CONTACT } from "../data/studio";
import { useMagnetic } from "../hooks/useMagnetic";

export function FooterTakeover() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);
  const magneticCalRef = useMagnetic<HTMLAnchorElement>(0.22);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(STUDIO_CONTACT.email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = STUDIO_CONTACT.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => setCopied(false), 2200);
  }

  return (
    <footer
      id="contact"
      className="relative z-10 scroll-mt-14 bg-[#0E0E10] text-[#F4F2EC]"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Editorial Prompt & Interactive Links */}
        <div className="px-5 pt-16 pb-14 sm:px-8 sm:pt-24 sm:pb-20 lg:px-12 lg:pt-28">
          <h2 className="max-w-[15ch] text-[clamp(2.35rem,5.8vw,5.1rem)] leading-[0.98] font-bold tracking-[-0.04em] text-[#F4F2EC]">
            Send us a{" "}
            <em className="pr-[0.06em] font-serif font-normal italic tracking-[-0.02em]">
              broken
            </em>{" "}
            URL or a{" "}
            <em className="pr-[0.06em] font-serif font-normal italic tracking-[-0.02em]">
              manual
            </em>{" "}
            workflow.
          </h2>

          <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-[#A2A2AA] sm:text-lg">
            We’ll send back a free 60-second teardown showing exactly what to fix.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              ref={magneticCalRef}
              href={STUDIO_CONTACT.calUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[48px] items-center gap-2.5 whitespace-nowrap bg-[#E64825] px-7 py-3.5 text-sm font-semibold text-[#0E0E10] transition-colors duration-150 hover:bg-[#ef5937] active:scale-[0.98]"
            >
              <span>Book a 15-Min Call</span>
              <ArrowUpRight
                size={16}
                weight="bold"
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-live="polite"
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 whitespace-nowrap border border-[#2C2C32] bg-transparent px-5 py-3.5 font-mono text-xs text-[#F4F2EC] transition-all duration-150 hover:border-[#F4F2EC] hover:bg-[#17171B] active:scale-[0.98] sm:text-[13px]"
            >
              {copied ? (
                <>
                  <Check
                    size={15}
                    weight="bold"
                    aria-hidden="true"
                    className="text-[#E64825]"
                  />
                  <span className="text-[#E64825]">Copied</span>
                </>
              ) : (
                <>
                  <CopySimple
                    size={15}
                    weight="bold"
                    aria-hidden="true"
                    className="text-[#A2A2AA]"
                  />
                  <span>{STUDIO_CONTACT.email}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Bottom Copyright & Engineering Stamp */}
        <div className="flex flex-col items-start justify-between gap-2 border-t border-[#232328] px-5 py-5 font-mono text-[11px] text-[#8E8E96] sm:flex-row sm:items-center sm:px-8 lg:px-12">
          <p>© 2026 Slovik Studios</p>
          <p>Remote Web &amp; Automation Engineering</p>
        </div>

        {/* Oversized Edge-to-Edge Architectural Wordmark */}
        <div className="overflow-hidden border-t border-[#232328] px-3 pt-5 pb-4 sm:px-6 sm:pt-7 sm:pb-6">
          <p
            aria-hidden="true"
            className="text-center text-[clamp(2.15rem,10.6vw,9.8rem)] leading-[0.88] font-extrabold tracking-[-0.055em] whitespace-nowrap text-[#F4F2EC] uppercase select-none"
          >
            SLOVIK STUDIOS
          </p>
        </div>
      </div>
    </footer>
  );
}
