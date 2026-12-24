import { useState } from "react";
import { ArrowUpRightIcon as ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";

type ClinicalRole = "Patient" | "Doctor" | "Admin";

const ROLE_VIEWS: Record<
  ClinicalRole,
  {
    headerTag: string;
    metrics: { label: string; value: string }[];
    rows: { title: string; meta: string; status: string }[];
  }
> = {
  Patient: {
    headerTag: "PATIENT RECORD #SS-4091",
    metrics: [
      { label: "MED ADHERENCE", value: "94%" },
      { label: "ACTIVE RX", value: "02" },
      { label: "NEXT CHECK-IN", value: "14:30" },
    ],
    rows: [
      {
        title: "Metformin 500mg · Morning Dose",
        meta: "Verified 08:04 AM",
        status: "TAKEN",
      },
      {
        title: "Lipid Panel Lab Sync",
        meta: "Shared with Dr. Rao",
        status: "SYNCED",
      },
    ],
  },
  Doctor: {
    headerTag: "CLINICAL TRIAGE QUEUE · OPD-02",
    metrics: [
      { label: "IN QUEUE", value: "03" },
      { label: "AVG WAIT", value: "06m" },
      { label: "EHR SYNC", value: "LIVE" },
    ],
    rows: [
      {
        title: "A. Mehta · Elevated BP Intake",
        meta: "Vitals 148/92 · Triage Flag",
        status: "PRIORITY",
      },
      {
        title: "R. Nair · Post-Op Med Review",
        meta: "Chart verified · 11m ago",
        status: "READY",
      },
    ],
  },
  Admin: {
    headerTag: "FACILITY CONTROL · MULTI-CLINIC",
    metrics: [
      { label: "DAILY INTAKE", value: "142" },
      { label: "SLA RATE", value: "99.8%" },
      { label: "ACTIVE DESKS", value: "06" },
    ],
    rows: [
      {
        title: "Cardiology Wing Intake Pipeline",
        meta: "Zero stalled records",
        status: "NOMINAL",
      },
      {
        title: "Pharmacy Rx Handoff Stream",
        meta: "42 prescriptions cleared",
        status: "ACTIVE",
      },
    ],
  },
};

export function SwasthyaSyncStage() {
  const [role, setRole] = useState<ClinicalRole>("Doctor");
  const view = ROLE_VIEWS[role];

  return (
    <div className="flex h-full flex-col justify-between bg-[#0E0E10] p-5 text-[#F4F2EC] sm:p-7">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#25252A] pb-3.5 font-mono text-[11px] text-[#9A9AA2]">
          <span>SWASTHYASYNC · CLINICAL PORTAL</span>
          <span className="text-[#F4F2EC]">{view.headerTag}</span>
        </div>

        {/* Crisp light-paper clinical preview inside dark instrument frame */}
        <div className="mt-4 border border-[#2C2C32] bg-[#F4F2EC] p-4 text-[#0E0E10]">
          {/* Interactive Role Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDD9CE] pb-3">
            <span className="font-mono text-[10.5px] tracking-[0.06em] text-[#64646C] uppercase">
              ROLE VIEW
            </span>
            <div
              role="group"
              aria-label="Clinical portal role switcher"
              className="inline-flex border border-[#DDD9CE] bg-[#ECEAE2] p-0.5 font-mono text-[10.5px]"
            >
              {(["Patient", "Doctor", "Admin"] as ClinicalRole[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  aria-pressed={role === r}
                  onClick={() => setRole(r)}
                  className={`cursor-pointer px-2.5 py-1 transition-colors ${
                    role === r
                      ? "bg-[#0E0E10] text-[#F4F2EC]"
                      : "text-[#64646C] hover:text-[#0E0E10]"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {/* Role metrics */}
          <div className="my-3 grid grid-cols-3 divide-x divide-[#DDD9CE] border border-[#DDD9CE] bg-[#FFFFFF]">
            {view.metrics.map((m) => (
              <div key={m.label} className="p-2.5 sm:p-3">
                <div className="font-mono text-[9.5px] tracking-[0.06em] text-[#64646C] uppercase">
                  {m.label}
                </div>
                <div className="mt-1 font-mono text-base font-medium text-[#0E0E10] sm:text-lg">
                  {m.value}
                </div>
              </div>
            ))}
          </div>

          {/* Clinical rows */}
          <div className="divide-y divide-[#DDD9CE] border border-[#DDD9CE] bg-[#FFFFFF]">
            {view.rows.map((row) => (
              <div
                key={row.title}
                className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5"
              >
                <div>
                  <div className="text-xs font-semibold text-[#0E0E10]">
                    {row.title}
                  </div>
                  <div className="font-mono text-[10px] text-[#64646C]">
                    {row.meta}
                  </div>
                </div>
                <span
                  className={`px-2 py-0.5 font-mono text-[10px] font-medium ${
                    row.status === "PRIORITY"
                      ? "bg-[#E64825] text-[#0E0E10]"
                      : "border border-[#DDD9CE] bg-[#F4F2EC] text-[#0E0E10]"
                  }`}
                >
                  {row.status}
                </span>
              </div>
            ))}
          </div>

          {/* Intake pipeline footer */}
          <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-[10px] text-[#64646C]">
            <span className="text-[#0E0E10]">INTAKE PIPELINE:</span>
            <span>Check-In</span>
            <span className="text-[#E64825]">→</span>
            <span>Vitals Synced</span>
            <span className="text-[#E64825]">→</span>
            <span className="text-[#0E0E10]">Shared Chart Ready</span>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#25252A] pt-3.5 font-mono text-[11px]">
        <span className="text-[#8E8E96]">SWITCH ROLES ABOVE TO INSPECT</span>
        <a
          href="https://swasthyasync-dusky.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium text-[#F4F2EC] transition-colors hover:text-[#E64825]"
        >
          <span>swasthyasync-dusky.vercel.app</span>
          <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
