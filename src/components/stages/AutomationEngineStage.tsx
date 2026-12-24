import { useEffect, useState } from "react";

interface WorkerSession {
  id: string;
  rule: string;
  latency: string;
}

const SESSIONS: WorkerSession[] = [
  { id: "WIN_01", rule: "slot == open", latency: "38ms" },
  { id: "WIN_02", rule: "delta <= threshold", latency: "44ms" },
  { id: "WIN_03", rule: "status == 200_OK", latency: "41ms" },
  { id: "WIN_04", rule: "regex_match(queue)", latency: "52ms" },
];

export function AutomationEngineStage() {
  const [matchedIndex, setMatchedIndex] = useState<number>(1);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setMatchedIndex(1);
      return;
    }

    const id = window.setInterval(() => {
      setMatchedIndex((prev) => (prev + 1) % SESSIONS.length);
    }, 1700);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="flex h-full flex-col justify-between bg-[#0E0E10] p-5 font-mono text-xs text-[#F4F2EC] sm:p-7">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#25252A] pb-3.5 text-[11px]">
          <span className="text-[#9A9AA2]">ORCHESTRATOR // 4-WINDOW POOL</span>
          <span className="inline-flex items-center gap-1.5 bg-[#E64825] px-2 py-0.5 text-[10px] font-medium text-[#0E0E10]">
            <span className="h-1.5 w-1.5 bg-[#0E0E10]" aria-hidden="true" />
            <span>ntfy PUSH · {SESSIONS[matchedIndex].id} DISPATCHED</span>
          </span>
        </div>

        {/* 4-Quadrant Browser Orchestration Grid */}
        <div className="mt-4 grid grid-cols-1 gap-px border border-[#25252A] bg-[#25252A] sm:grid-cols-2">
          {SESSIONS.map((session, idx) => {
            const isMatch = idx === matchedIndex;
            return (
              <div
                key={session.id}
                className={`p-4 transition-colors duration-200 ${
                  isMatch ? "bg-[#1A1413]" : "bg-[#121215]"
                }`}
              >
                <div className="flex items-center justify-between text-[10.5px]">
                  <span className="font-medium text-[#F4F2EC]">{session.id}</span>
                  <span
                    className={`px-1.5 py-0.5 text-[9.5px] ${
                      isMatch
                        ? "bg-[#E64825] font-medium text-[#0E0E10]"
                        : "border border-[#2C2C32] text-[#8E8E96]"
                    }`}
                  >
                    {isMatch ? "RULE MATCH" : "POLLING"}
                  </span>
                </div>

                <div className="mt-3 border-t border-[#232328] pt-2.5 text-[11px]">
                  <div className="text-[#8E8E96]">FILTER</div>
                  <div className="mt-0.5 text-[#E2DFD7]">{session.rule}</div>
                </div>

                <div className="mt-2.5 flex items-center justify-between text-[10.5px] text-[#8E8E96]">
                  <span>DOM SYNC</span>
                  <span className="text-[#F4F2EC]">{session.latency}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#25252A] pt-3.5 text-[11px]">
        <span className="text-[#8E8E96]">PYTHON + ISOLATED BROWSER CONTEXTS</span>
        <span className="text-[#E64825]">PRIVATE CLIENT DEPLOYMENT</span>
      </div>
    </div>
  );
}
