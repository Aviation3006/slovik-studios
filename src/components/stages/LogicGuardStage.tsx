import { useEffect, useState } from "react";
import { ArrowUpRightIcon as ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";

const SCAN_PHASES = [
  "Parsing Tree-sitter AST (42 nodes)...",
  "Evaluating dataflow taint across PR diff...",
  "SARIF v2.1.0 emitted · 1 high-severity logic flaw",
];

export function LogicGuardStage() {
  const [phase, setPhase] = useState(2);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setPhase(2);
      return;
    }

    setPhase(0);
    const t1 = window.setTimeout(() => setPhase(1), 450);
    const t2 = window.setTimeout(() => setPhase(2), 950);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  return (
    <div className="flex h-full flex-col justify-between bg-[#0E0E10] p-5 font-mono text-xs text-[#F4F2EC] sm:p-7">
      <div>
        {/* Terminal chrome header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#25252A] pb-3.5">
          <div className="flex items-center gap-2 text-[11px] text-[#9A9AA2]">
            <span className="h-2 w-2 bg-[#E64825]" aria-hidden="true" />
            <span>logicguard scan --sarif pr-418.diff</span>
          </div>
          <div className="flex items-center gap-2 text-[10px] tracking-[0.06em] uppercase">
            <span className="border border-[#2C2C32] bg-[#161619] px-2 py-0.5 text-[#F4F2EC]">
              PyPI
            </span>
            <span className="border border-[#2C2C32] bg-[#161619] px-2 py-0.5 text-[#F4F2EC]">
              GitHub Marketplace
            </span>
          </div>
        </div>

        {/* PR Diff + Tree-sitter AST block */}
        <div className="mt-4 border border-[#232328] bg-[#141417] p-3.5 text-[11px] leading-[1.6] sm:p-4">
          <div className="mb-2 flex items-center justify-between text-[10px] text-[#8E8E96]">
            <span>src/api/credits.py · lines 41-47</span>
            <span>AST: Python 3.12</span>
          </div>
          <div className="overflow-x-auto">
            <pre className="whitespace-pre text-[#D6D4CC]">
              <code>
                <span className="block text-[#8E8E96]">
                  {"  41  async def transfer_credits(req, acct_id):"}
                </span>
                <span className="block bg-[#2A1715] px-1 text-[#F48A72]">
                  {"- 42    assert req.user.id == acct.owner_id"}
                </span>
                <span className="block bg-[#15241B] px-1 text-[#8BD5A8]">
                  {"+ 43    acct = await db.get_account(acct_id)"}
                </span>
                <span className="block bg-[#15241B] px-1 text-[#8BD5A8]">
                  {"+ 44    return await ledger.commit(acct, req.amount)"}
                </span>
              </code>
            </pre>
          </div>
        </div>

        {/* Live AST + SARIF Output */}
        <div className="mt-4 space-y-2.5">
          <div className="flex items-center justify-between text-[11px] text-[#A2A2AA]">
            <span>{SCAN_PHASES[phase]}</span>
            <span className="text-[#F4F2EC]">140ms</span>
          </div>

          <div
            className={`border p-3.5 transition-all duration-300 ${
              phase === 2
                ? "border-[#E64825]/70 bg-[#1B1312] opacity-100"
                : "border-[#232328] bg-[#141417] opacity-40"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px]">
              <span className="font-medium text-[#E64825]">
                SARIF 2.1.0 · RULE LG-BL-04 [ERROR]
              </span>
              <span className="text-[#9A9AA2]">CWE-639 · HIGH CONFIDENCE</span>
            </div>
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#E2DFD7]">
              Removed caller ownership invariant on{" "}
              <span className="text-[#F4F2EC]">acct_id</span> allows cross-tenant
              credit transfer via direct account identifier mutation.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom stage bar */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#25252A] pt-3.5 text-[11px]">
        <span className="text-[#8E8E96]">pip install logicguard</span>
        <a
          href="https://logicguard.me"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium text-[#F4F2EC] transition-colors hover:text-[#E64825]"
        >
          <span>logicguard.me</span>
          <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
