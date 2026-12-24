import { useEffect, useState } from "react";
import { ArrowUpRightIcon as ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { ListIcon as List } from "@phosphor-icons/react/dist/ssr/List";
import { XIcon as X } from "@phosphor-icons/react/dist/ssr/X";

function formatClock(date: Date, timeZone: string, withSeconds: boolean) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    ...(withSeconds ? { second: "2-digit" } : {}),
    hour12: false,
  }).format(date);
}

export function TopBar() {
  const [now, setNow] = useState<Date>(() => new Date());
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const istFull = formatClock(now, "Asia/Kolkata", true);
  const utcFull = formatClock(now, "UTC", true);
  const istCompact = formatClock(now, "Asia/Kolkata", false);
  const utcCompact = formatClock(now, "UTC", false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#DDD9CE] bg-[#F4F2EC]/92 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="inline-flex shrink-0 items-baseline gap-0.5 text-xs font-extrabold tracking-[-0.02em] text-[#0E0E10] uppercase sm:text-sm"
        >
          <span>SLOVIK STUDIOS</span>
          <sup className="text-[9px] font-semibold text-[#E64825]">®</sup>
        </a>

        <div
          aria-label="Studio timezones"
          className="hidden items-center gap-3 font-mono text-[11px] tracking-[0.04em] text-[#64646C] sm:flex"
        >
          <span>IST {istFull}</span>
          <span className="text-[#DDD9CE]" aria-hidden="true">
            /
          </span>
          <span>UTC {utcFull}</span>
        </div>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          <a
            href="#work"
            className="text-xs font-medium tracking-[0.02em] text-[#64646C] transition-colors hover:text-[#0E0E10]"
          >
            Work
          </a>
          <a
            href="#capabilities"
            className="text-xs font-medium tracking-[0.02em] text-[#64646C] transition-colors hover:text-[#0E0E10]"
          >
            Capabilities
          </a>
          <a
            href="#contact"
            className="group inline-flex items-center gap-1 text-xs font-semibold tracking-[0.01em] text-[#0E0E10] transition-colors hover:text-[#E64825]"
          >
            <span>Start a Sprint</span>
            <ArrowUpRight
              size={13}
              weight="bold"
              aria-hidden="true"
              className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <span className="font-mono text-[10px] tracking-[0.02em] text-[#64646C] sm:hidden">
            IST {istCompact} / UTC {utcCompact}
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#DDD9CE] bg-[#F4F2EC] text-[#0E0E10] transition-colors hover:border-[#0E0E10]"
          >
            {menuOpen ? (
              <X size={18} weight="bold" aria-hidden="true" />
            ) : (
              <List size={18} weight="bold" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[#DDD9CE] bg-[#F4F2EC] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#DDD9CE]">
            <a
              href="#work"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] items-center justify-between text-sm font-medium text-[#0E0E10]"
            >
              <span>Work</span>
              <span className="font-mono text-[11px] text-[#64646C]">INDEX</span>
            </a>
            <a
              href="#capabilities"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] items-center justify-between text-sm font-medium text-[#0E0E10]"
            >
              <span>Capabilities</span>
              <span className="font-mono text-[11px] text-[#64646C]">SPECS</span>
            </a>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] items-center justify-between text-sm font-semibold text-[#E64825]"
            >
              <span>Start a Sprint</span>
              <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
