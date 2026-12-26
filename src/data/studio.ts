export type WorkId =
  | "kaya-fine-jewellery"
  | "arka-buildtech"
  | "atelier-krono"
  | "logicguard"
  | "swasthyasync"
  | "automation-engine";

export interface WorkProject {
  id: WorkId;
  index: string;
  name: string;
  discipline: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  href?: string;
  displayLink: string;
  badges?: string[];
}

export interface CapabilitySpec {
  roman: string;
  title: string;
  turnaround: string;
  summary: string;
  deliverables: string[];
  stackTags: string[];
}

export const WORK_PROJECTS: WorkProject[] = [
  {
    id: "kaya-fine-jewellery",
    index: "01",
    name: "KAYA Fine Jewellery",
    discipline: "E-Commerce · Interactive Storefront Build",
    summary:
      "Mobile-first luxury jewellery storefront engineered for high-conversion checkout, featuring live metal-finish image switching, ring sizing with real-time stock states, member accounts, INR/USD currency switching, and a full-page UPI & card checkout flow.",
    imageSrc: "/work/kaya-fine-jewellery.png",
    imageAlt: "KAYA Fine Jewellery luxury e-commerce storefront hero and collection preview",
    href: "https://kaya-fine-jewellery.vercel.app/",
    displayLink: "kaya-fine-jewellery.vercel.app",
    badges: ["React", "TypeScript", "Custom Checkout", "Mobile-First UI"],
  },
  {
    id: "arka-buildtech",
    index: "02",
    name: "Arka Buildtech",
    discipline: "B2B / Commercial EPC · Reference Build",
    summary:
      "Flagship commercial construction & EPC platform combining a Three.js scroll-linked 3D architectural assembly, an interactive elevation-to-facade comparator, slide-out engineering dossiers, and a structured B2B tender & BOQ desk.",
    imageSrc: "/work/arka-buildtech.png",
    imageAlt: "Arka Buildtech commercial EPC architectural showcase and KPI header",
    href: "https://arka-buildtech.vercel.app",
    displayLink: "arka-buildtech.vercel.app",
    badges: ["Three.js", "GSAP", "Lenis", "B2B RFQ System"],
  },
  {
    id: "atelier-krono",
    index: "03",
    name: "Atelier Krono",
    discipline: "Interactive 3D & Luxury Web",
    summary:
      "Luxury horology storefront engineered for crisp mobile browsing, tactile product inspection, and sub-second page transitions.",
    imageSrc: "/work/atelier-krono.png",
    imageAlt: "Atelier Krono K-01 chronograph storefront hero view",
    href: "https://atelier-krono.vercel.app",
    displayLink: "atelier-krono.vercel.app",
  },
  {
    id: "logicguard",
    index: "04",
    name: "LogicGuard",
    discipline: "AI Security & AST Engine",
    summary:
      "Static and AI business-logic auditor parsing Python and TypeScript PR diffs with Tree-sitter AST and emitting SARIF findings directly in CI.",
    imageSrc: "/work/logicguard.png",
    imageAlt: "LogicGuard pull request scanner and unified diff analysis interface",
    href: "https://logicguard.me",
    displayLink: "logicguard.me",
    badges: ["Live on PyPI", "GitHub Marketplace"],
  },
  {
    id: "swasthyasync",
    index: "05",
    name: "SwasthyaSync",
    discipline: "Full-Stack Healthcare Portal",
    summary:
      "Unified clinical portal connecting patients, doctors, and administrators with shared records, medication tracking, and streamlined intake.",
    imageSrc: "/work/swasthyasync.png",
    imageAlt: "SwasthyaSync multi-role healthcare access and patient portal",
    href: "https://swasthyasync-dusky.vercel.app",
    displayLink: "swasthyasync-dusky.vercel.app",
  },
  {
    id: "automation-engine",
    index: "06",
    name: "Multi-Session Automation Engine",
    discipline: "Python & Browser Orchestration",
    summary:
      "High-speed multi-window browser worker pool with deterministic rule filters and instant push alerts for time-critical workflows.",
    imageSrc: "/work/automation-engine.png",
    imageAlt: "Multi-Session Automation Engine synchronized browser workflow view",
    displayLink: "Private client deployment",
  },
];

export const CAPABILITY_SPECS: CapabilitySpec[] = [
  {
    roman: "I.",
    title: "Conversion Web Sprints",
    turnaround: "7-Day Turnaround",
    summary:
      "Sub-second storefront and landing page architecture built for direct acquisition and clean code ownership.",
    deliverables: [
      "Mobile-first rebuilds",
      "Sub-second static/React architecture",
      "WhatsApp & CRM lead capture",
      "Ad-funnel & telemetry optimization",
      "100% source ownership",
    ],
    stackTags: ["React 19", "TypeScript", "Vite / Next", "Tailwind"],
  },
  {
    roman: "II.",
    title: "Custom Workflow & Python Ops",
    turnaround: "1-2 Week Builds",
    summary:
      "Autonomous lead pipelines, multi-session browser workers, and bespoke internal control planes that replace manual ops.",
    deliverables: [
      "Automated lead pipelines",
      "Multi-session browser bots",
      "Data scrapers & alert engines",
      "Internal portals & triage queues",
      "Optional upkeep retainer",
    ],
    stackTags: ["Python", "Playwright", "FastAPI", "SARIF / CLI"],
  },
];

export const ENGAGEMENT_CADENCE = [
  "15-Min Diagnosis",
  "Live Staging in Days",
  "Full Code Handover",
] as const;

export const STUDIO_CONTACT = {
  calUrl: "https://cal.com/slovikstudios",
  email: "hello.slovikstudio@gmail.com",
} as const;
