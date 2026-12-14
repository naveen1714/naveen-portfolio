import React, {
  useState,
  useEffect,
  useMemo,
  createContext,
  useContext,
} from "react";
import {
  Mail,
  Phone,
  MapPin,
  Sun,
  Moon,
  Printer,
  ExternalLink,
  Code2,
  Layers,
  Zap,
  Briefcase,
  GraduationCap,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
}

const PROFILE = {
  name: "Naveen Saini",
  title: "Technical Lead & Senior Frontend Engineer",
  tagline:
    "8+ years architecting scalable React, Next.js, and TypeScript web applications with high-performance UI systems and clean frontend architecture.",
  location: "Gurugram, Delhi-NCR, India",
  phone: "+91 8700191667", // Or "+91 87001 91667"
  email: "naveen1714@gmail.com", // Replace with your personal email
  github: "https://github.com/naveen1714",
  linkedin: "https://linkedin.com/in/naveen-saini-dev",
};

const SKILLS: Record<string, string[]> = {
  "Frontend Core": [
    "React 18/19",
    "Next.js (App Router)",
    "TypeScript",
    "JavaScript (ES6+)",
    "HTML5 / CSS3",
    "Tailwind CSS",
  ],
  "State & Data": [
    "Redux Toolkit",
    "React Query / TanStack",
    "Context API",
    "REST APIs",
    "GraphQL",
  ],
  "Architecture & Perf": [
    "Code Splitting",
    "List Virtualization",
    "Core Web Vitals",
    "Micro-Frontends",
    "Compound Components",
  ],
  "Backend & Tooling": [
    "Node.js",
    "Express",
    "PostgreSQL / MongoDB",
    "Git / GitHub",
    "Vite",
    "CI/CD & Vercel",
  ],
};

const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Senior Frontend Engineer / Technical Lead",
    company: "SourceFuse Technologies India",
    period: "2021 — Dec 2026 (5 yrs 10 mos)",
    location: "Noida / Hybrid",
    highlights: [
      "Architected modular React & TypeScript enterprise platforms, reducing bundle size by 35% via route-level code splitting and lazy loading.",
      "Engineered dynamic rich-text template editors supporting real-time variable injection and multi-format document previews.",
      "Mentored frontend engineers, led PR code reviews, and standardized reusable UI component libraries across multiple client teams.",
    ],
  },
  {
    role: "Technical Associate (Frontend Engineering)",
    company: "Policybazaar.com",
    period: "Previous Tenure",
    location: "Gurugram, India",
    highlights: [
      "Built high-conversion consumer insurance comparison funnels with responsive React interfaces and optimized Core Web Vitals.",
      "Collaborated with product and API teams to streamline multi-step form validation and state persistence.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Bhadani Technology",
    period: "Early Career",
    location: "India",
    highlights: [
      "Developed responsive single-page web applications and reusable JavaScript UI modules.",
    ],
  },
];

function RichTextStudioDemo() {
  const [template, setTemplate] = useState<string>(
    `<h4 class="font-bold text-base mb-1">Offer Summary — {{company}}</h4>
<p>Welcome <strong>{{candidate}}</strong>! You are joining as <strong>{{role}}</strong> on <strong>{{startDate}}</strong>.</p>`,
  );
  const [vars, setVars] = useState<Record<string, string>>({
    company: "Enterprise Tech",
    candidate: "Naveen Saini",
    role: "Technical Lead",
    startDate: "Jan 2027",
  });

  const insertVariable = (key: string) => {
    setTemplate((prev) => `${prev} {{${key}}}`);
  };

  const renderedPreview = useMemo(() => {
    return Object.entries(vars).reduce(
      (acc, [key, value]) => acc.replaceAll(`{{${key}}}`, value || `[${key}]`),
      template,
    );
  }, [template, vars]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {Object.keys(vars).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => insertVariable(key)}
            className="px-2.5 py-1 text-xs font-mono rounded bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800"
          >
            + {`{{${key}}}`}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(vars).map(([key, val]) => (
              <input
                key={key}
                value={val}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setVars((prev) => ({ ...prev, [key]: e.target.value }))
                }
                placeholder={key}
                className="px-2.5 py-1.5 text-xs rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
              />
            ))}
          </div>
          <textarea
            rows={4}
            value={template}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
              setTemplate(e.target.value)
            }
            className="w-full p-2.5 text-xs font-mono rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
          />
        </div>

        <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm">
          <div className="text-[11px] uppercase tracking-wider text-slate-400 mb-2 font-semibold">
            Live Compiled Output
          </div>
          <div dangerouslySetInnerHTML={{ __html: renderedPreview }} />
        </div>
      </div>
    </div>
  );
}

interface GridRow {
  id: number;
  engineer: string;
  stack: string;
  latency: string;
}

const ROW_HEIGHT = 36;
const VIEWPORT_HEIGHT = 216;

function VirtualizedGridDemo() {
  const [scrollTop, setScrollTop] = useState<number>(0);
  const [filter, setFilter] = useState<string>("");

  const rows = useMemo<GridRow[]>(
    () =>
      Array.from({ length: 10000 }, (_, i) => ({
        id: i + 1,
        engineer: `Module #${i + 1}`,
        stack:
          i % 3 === 0
            ? "React 19 + TS"
            : i % 3 === 1
              ? "Next.js App Router"
              : "Redux Toolkit",
        latency: `${(i % 12) + 4}ms`,
      })),
    [],
  );

  const filteredRows = useMemo(
    () =>
      rows.filter(
        (r) =>
          r.engineer.toLowerCase().includes(filter.toLowerCase()) ||
          r.stack.toLowerCase().includes(filter.toLowerCase()),
      ),
    [rows, filter],
  );

  const startIndex = Math.floor(scrollTop / ROW_HEIGHT);
  const visibleCount = Math.ceil(VIEWPORT_HEIGHT / ROW_HEIGHT) + 2;
  const visibleRows = filteredRows.slice(startIndex, startIndex + visibleCount);

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <input
          value={filter}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            setFilter(e.target.value);
            setScrollTop(0);
          }}
          placeholder="Filter 10,000 virtualized rows..."
          className="px-3 py-1.5 text-xs rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 sm:w-64"
        />
        <span className="text-xs text-slate-500 dark:text-slate-400">
          Showing <strong>{visibleRows.length}</strong> DOM nodes out of{" "}
          <strong>{filteredRows.length.toLocaleString()}</strong> rows
        </span>
      </div>

      <div
        onScroll={(e: React.UIEvent<HTMLDivElement>) =>
          setScrollTop(e.currentTarget.scrollTop)
        }
        style={{ height: VIEWPORT_HEIGHT }}
        className="overflow-y-auto border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-950 relative"
      >
        <div
          style={{
            height: filteredRows.length * ROW_HEIGHT,
            position: "relative",
          }}
        >
          <div
            style={{ transform: `translateY(${startIndex * ROW_HEIGHT}px)` }}
          >
            {visibleRows.map((row) => (
              <div
                key={row.id}
                style={{ height: ROW_HEIGHT }}
                className="grid grid-cols-4 items-center px-3 text-xs border-b border-slate-100 dark:border-slate-800"
              >
                <span className="font-mono text-indigo-600 dark:text-indigo-400">
                  #{row.id}
                </span>
                <span className="font-medium">{row.engineer}</span>
                <span className="text-slate-500">{row.stack}</span>
                <span className="text-right font-mono text-emerald-600 dark:text-emerald-400">
                  {row.latency}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

interface TabsContextType {
  activeTab: string;
  setActiveTab: (val: string) => void;
}

const CompoundTabsContext = createContext<TabsContextType | null>(null);

function CompoundTabs({
  defaultValue,
  children,
}: {
  defaultValue: string;
  children: React.ReactNode;
}) {
  const [activeTab, setActiveTab] = useState<string>(defaultValue);
  return (
    <CompoundTabsContext.Provider value={{ activeTab, setActiveTab }}>
      <div>{children}</div>
    </CompoundTabsContext.Provider>
  );
}

function CompoundTabTrigger({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  const ctx = useContext(CompoundTabsContext);
  if (!ctx) return null;
  const isActive = ctx.activeTab === value;
  return (
    <button
      type="button"
      onClick={() => ctx.setActiveTab(value)}
      className={`px-3 py-1.5 text-xs font-medium rounded-md transition ${
        isActive
          ? "bg-indigo-600 text-white"
          : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
      }`}
    >
      {label}
    </button>
  );
}

function CompoundTabContent({
  value,
  children,
}: {
  value: string;
  children: React.ReactNode;
}) {
  const ctx = useContext(CompoundTabsContext);
  if (!ctx || ctx.activeTab !== value) return null;
  return (
    <div className="mt-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs">
      {children}
    </div>
  );
}

function GitHubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LinkedInIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17.34V10.67H6.12V17.34H8.34ZM7.23 9.75A1.29 1.29 0 1 0 7.23 7.17A1.29 1.29 0 0 0 7.23 9.75ZM17.89 17.34V13.68C17.89 11.72 16.84 10.52 15.14 10.52C13.97 10.52 13.35 11.16 13.04 11.63V10.67H10.9C10.93 11.27 10.9 17.34 10.9 17.34H13.12V13.62C13.12 13.42 13.13 13.22 13.19 13.08C13.35 12.68 13.72 12.27 14.34 12.27C15.14 12.27 15.67 12.88 15.67 13.77V17.34H17.89Z" />
    </svg>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [activeDemo, setActiveDemo] = useState<"editor" | "grid" | "compound">(
    "editor",
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
      <header className="sticky top-0 z-30 backdrop-blur bg-white/80 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800 no-print">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <span className="font-bold tracking-tight text-indigo-600 dark:text-indigo-400">
            NS<span className="text-slate-800 dark:text-slate-200">.dev</span>
          </span>
          <nav className="hidden sm:flex items-center gap-6 text-sm text-slate-600 dark:text-slate-300">
            <a href="#projects" className="hover:text-indigo-500">
              Interactive Demos
            </a>
            <a href="#experience" className="hover:text-indigo-500">
              Experience
            </a>
            <a href="#skills" className="hover:text-indigo-500">
              Tech Stack
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <Printer className="w-3.5 h-3.5" /> Print Resume
            </button>
            <button
              type="button"
              aria-label="Toggle theme"
              onClick={() => setDarkMode((d) => !d)}
              className="p-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-10 space-y-14">
        <section className="space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
            <Sparkles className="w-3.5 h-3.5" /> Open to Technical Lead & Senior
            Frontend Roles
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            {PROFILE.name}
          </h1>
          <p className="text-lg sm:text-xl font-medium text-indigo-600 dark:text-indigo-400">
            {PROFILE.title}
          </p>
          <p className="max-w-2xl text-slate-600 dark:text-slate-300 leading-relaxed">
            {PROFILE.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2 text-sm">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-medium hover:opacity-90"
            >
              <GitHubIcon className="w-4 h-4" /> GitHub (naveen1714)
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 font-medium hover:bg-slate-100 dark:hover:bg-slate-900"
            >
              <LinkedInIcon className="w-4 h-4 text-sky-500" /> LinkedIn
            </a>
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 font-medium hover:bg-slate-100 dark:hover:bg-slate-900"
            >
              <Phone className="w-4 h-4 text-emerald-500" /> {PROFILE.phone}
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 font-medium hover:bg-slate-100 dark:hover:bg-slate-900"
            >
              <Mail className="w-4 h-4 text-indigo-500" /> {PROFILE.email}
            </a>
            <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-xs">
              <MapPin className="w-3.5 h-3.5" /> {PROFILE.location}
            </span>
          </div>
        </section>

        <section id="projects" className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <Code2 className="w-6 h-6 text-indigo-500" /> Interactive
                Architecture Demos
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Live, working frontend patterns built directly into this
                portfolio.
              </p>
            </div>
            <div className="flex gap-2 no-print">
              <button
                type="button"
                onClick={() => setActiveDemo("editor")}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border ${
                  activeDemo === "editor"
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "border-slate-300 dark:border-slate-700"
                }`}
              >
                Rich-Text Studio
              </button>
              <button
                type="button"
                onClick={() => setActiveDemo("grid")}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border ${
                  activeDemo === "grid"
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "border-slate-300 dark:border-slate-700"
                }`}
              >
                10k Virtualized Grid
              </button>
              <button
                type="button"
                onClick={() => setActiveDemo("compound")}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border ${
                  activeDemo === "compound"
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "border-slate-300 dark:border-slate-700"
                }`}
              >
                Compound UI Kit
              </button>
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 shadow-sm">
            {activeDemo === "editor" && (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">
                    1. Rich-Text Template & Dynamic Variable Studio
                  </h3>
                  <a
                    href="https://github.com/naveen1714/rich-text-template-studio"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-indigo-500 hover:underline"
                  >
                    Source Repo <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <RichTextStudioDemo />
              </>
            )}

            {activeDemo === "grid" && (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">
                    2. Zero-Dependency 10,000-Row Virtualized Data Grid
                  </h3>
                  <a
                    href="https://github.com/naveen1714/react-virtualized-grid"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-indigo-500 hover:underline"
                  >
                    Source Repo <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <VirtualizedGridDemo />
              </>
            )}

            {activeDemo === "compound" && (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">
                    3. Compound Component UI Kit (Context Composition)
                  </h3>
                  <a
                    href="https://github.com/naveen1714/react-compound-ui-kit"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-indigo-500 hover:underline"
                  >
                    Source Repo <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <CompoundTabs defaultValue="pattern">
                  <div className="flex gap-2">
                    <CompoundTabTrigger
                      value="pattern"
                      label="Compound Pattern"
                    />
                    <CompoundTabTrigger value="ts" label="Strict TypeScript" />
                    <CompoundTabTrigger
                      value="perf"
                      label="Zero Prop Drilling"
                    />
                  </div>
                  <CompoundTabContent value="pattern">
                    Parent and child components share implicit state via React
                    Context, keeping consumer JSX clean and declarative.
                  </CompoundTabContent>
                  <CompoundTabContent value="ts">
                    Typed context boundaries prevent invalid child usage and
                    provide full autocomplete across component slots.
                  </CompoundTabContent>
                  <CompoundTabContent value="perf">
                    Only active tab panels mount in the DOM, keeping rendering
                    lightweight across complex dashboards.
                  </CompoundTabContent>
                </CompoundTabs>
              </>
            )}
          </div>
        </section>

        <section id="skills" className="space-y-5">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Layers className="w-6 h-6 text-indigo-500" /> Core Technical Stack
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(SKILLS).map(([category, items]) => (
              <div
                key={category}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 space-y-3"
              >
                <h3 className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                  <Zap className="w-4 h-4" /> {category}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-xs rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-5">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Briefcase className="w-6 h-6 text-indigo-500" /> Work Experience
            </h2>
            <div className="space-y-4">
              {EXPERIENCE.map((exp) => (
                <div
                  key={exp.company}
                  className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <h3 className="font-bold text-base">{exp.role}</h3>
                    <span className="text-xs font-mono text-indigo-600 dark:text-indigo-400">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {exp.company} • {exp.location}
                  </p>
                  <ul className="space-y-1.5 pt-2 text-sm text-slate-600 dark:text-slate-300">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-indigo-500" /> Education
            </h2>
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 space-y-2">
              <h3 className="font-bold text-base">
                B.Tech in Computer Science
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Vaish College of Engineering, MDU
              </p>
              <p className="text-xs font-mono text-indigo-600 dark:text-indigo-400">
                Graduated 2013
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
        Built with React, TypeScript & Tailwind CSS • Naveen Saini
      </footer>
    </div>
  );
}
