"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { db } from "@/lib/firebase/firebase";
import { addDoc, collection } from "firebase/firestore";
import { Projects } from "@/lib/fetures/project/components/project";
import { SpotlightCard } from "@/lib/components/spotlight-card";
import {
  ArrowDown,
  ArrowUpRight,
  Boxes,
  Check,
  Code2,
  Copy,
  Download,
  Gauge,
  GitPullRequest,
  Layout,
  Mail,
  MapPin,
  Menu,
  Palette,
  Phone,
  Send,
  Smartphone,
  Sparkles,
  Terminal,
  X,
  Zap,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────
type NavItem = { label: string; href: string };
type Skill = { name: string; years: string; level: "Expert" | "Advanced" | "Intermediate"; pct: number };
type SkillGroup = { category: string; subtitle: string; skills: Skill[] };
type Service = {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
  large?: boolean;
};

// ─── Data ─────────────────────────────────────────────────────────────────────
const NAV: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const TECH_STACK = [
  { name: "Flutter", code: "FL" },
  { name: "React.js", code: "RE" },
  { name: "Next.js", code: "NX" },
  { name: "TypeScript", code: "TS" },
  { name: "Tailwind CSS", code: "TW" },
  { name: "Node.js", code: "ND" },
  { name: "MongoDB", code: "MG" },
  { name: "Supabase", code: "SB" },
  { name: "Firebase", code: "FB" },
  { name: "Git", code: "GT" },
  { name: "Figma", code: "FG" },
];

const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend & Mobile",
    subtitle: "UI systems & cross-platform apps",
    skills: [
      { name: "Flutter", years: "2+ yrs", level: "Expert", pct: 95 },
      { name: "React.js", years: "2+ yrs", level: "Expert", pct: 95 },
      { name: "JavaScript", years: "2+ yrs", level: "Expert", pct: 92 },
      { name: "Tailwind CSS", years: "2+ yrs", level: "Expert", pct: 90 },
      { name: "Next.js", years: "2+ yrs", level: "Advanced", pct: 82 },
      { name: "TypeScript", years: "2+ yrs", level: "Advanced", pct: 80 },
    ],
  },
  {
    category: "Backend & Cloud",
    subtitle: "APIs, real-time sync & databases",
    skills: [
      { name: "Firebase", years: "2+ yrs", level: "Advanced", pct: 86 },
      { name: "Supabase", years: "2+ yrs", level: "Advanced", pct: 82 },
      { name: "REST APIs", years: "2+ yrs", level: "Advanced", pct: 78 },
      { name: "Node.js", years: "2+ yrs", level: "Intermediate", pct: 68 },
    ],
  },
  {
    category: "Tools & Craft",
    subtitle: "Design fidelity & workflow",
    skills: [
      { name: "Responsive Design", years: "2+ yrs", level: "Expert", pct: 93 },
      { name: "Git & GitHub", years: "2+ yrs", level: "Advanced", pct: 85 },
      { name: "Figma", years: "2+ yrs", level: "Intermediate", pct: 68 },
    ],
  },
];

const SERVICES: Service[] = [
  {
    icon: Smartphone,
    title: "Mobile & Frontend Engineering",
    desc: "Building production-ready Flutter mobile apps and responsive Next.js web applications with clean architecture, smooth animations, and pixel-level attention to detail.",
    large: true,
  },
  {
    icon: Layout,
    title: "Responsive Cross-Platform UI",
    desc: "Crafting adaptive, mobile-first interfaces that feel native across phones, tablets, and desktops without sacrificing speed or clarity.",
    large: true,
  },
  {
    icon: Palette,
    title: "UI/UX Design Systems",
    desc: "Designing intuitive, accessible interfaces grounded in hierarchy, whitespace, and modern studio aesthetics.",
  },
  {
    icon: Boxes,
    title: "Reusable Component Libraries",
    desc: "Developing modular, well-typed component systems that keep product teams fast and visually consistent.",
  },
  {
    icon: Gauge,
    title: "Performance Optimization",
    desc: "Auditing bundle size, rendering pipelines, and API latency for instant interactions and high Core Web Vitals.",
  },
  {
    icon: GitPullRequest,
    title: "Code Review & Consulting",
    desc: "Helping teams structure scalable codebases, tighten state management, and ship cleanly to production.",
  },
];

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    handle: "prince-kumar-9466432ba",
    url: "https://www.linkedin.com/in/prince-kumar-9466432ba/",
    icon: LinkedInIcon,
  },
  {
    name: "GitHub",
    handle: "princeGithub999",
    url: "https://github.com/princeGithub999",
    icon: GitHubIcon,
  },
];

const LEVEL_STYLES: Record<Skill["level"], string> = {
  Expert: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  Advanced: "border-white/10 bg-white/[0.04] text-zinc-200",
  Intermediate: "border-white/10 bg-white/[0.02] text-zinc-400",
};

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar({ active }: { active: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled
        ? "bg-[#09090b]/80 backdrop-blur-2xl border-b border-white/[0.07]"
        : "bg-transparent border-b border-transparent"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <a href="#hero" className="inline-flex items-center gap-2.5 group">
          <span className="w-8 h-8 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center font-mono text-xs text-emerald-400 group-hover:border-emerald-500/40 transition-colors">
            &lt;/&gt;
          </span>
          <span className="text-sm font-semibold tracking-tight text-zinc-100">
            Prince Kumar
          </span>
        </a>

        {/* Centered Pill Nav */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-1 p-1 rounded-full bg-white/[0.03] border border-white/[0.08] backdrop-blur-xl"
        >
          {NAV.map((item) => {
            const isActive = active === item.label;
            return (
              <a
                key={item.label}
                href={item.href}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${isActive
                  ? "bg-zinc-100 text-zinc-950 shadow-sm"
                  : "text-zinc-400 hover:text-zinc-100"
                  }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-2.5">
          <a
            href="/resumes.pdf"
            download
            className="px-3.5 py-1.5 rounded-full text-xs font-medium text-zinc-300 hover:text-white border border-white/[0.08] hover:border-white/20 transition"
          >
            Resume
          </a>
          <a
            href="#contact"
            className="px-4 py-1.5 rounded-full bg-zinc-100 text-zinc-950 text-xs font-semibold hover:bg-white transition inline-flex items-center gap-1"
          >
            Hire Me
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="md:hidden w-9 h-9 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-center text-zinc-200"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden bg-[#0c0c0f]/95 backdrop-blur-2xl border-b border-white/10 px-6 py-5 space-y-2">
          {NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className={`block px-3 py-2.5 rounded-xl text-sm transition ${active === item.label
                ? "bg-white/[0.07] text-white font-medium"
                : "text-zinc-400 hover:text-white"
                }`}
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3 flex gap-2">
            <a
              href="/resumes.pdf"
              download
              onClick={() => setMenuOpen(false)}
              className="flex-1 py-2.5 rounded-full border border-white/10 text-zinc-200 text-xs font-medium text-center"
            >
              Resume
            </a>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="flex-1 py-2.5 rounded-full bg-zinc-100 text-zinc-950 text-xs font-semibold text-center"
            >
              Hire Me
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-20 pb-16"
    >
      {/* Subtle architectural grid & ambient glow */}
      <div
        className="absolute inset-0 studio-grid opacity-55 pointer-events-none"
        style={{
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 20%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 20%, black 35%, transparent 100%)",
        }}
      />
      <div
        className="absolute -top-48 left-1/2 -translate-x-1/2 w-[820px] h-[420px] rounded-full pointer-events-none blur-[140px]"
        style={{ background: "rgba(52, 211, 153, 0.08)" }}
      />

      <div className="relative max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center py-8">
        {/* Left Column */}
        <div className="lg:col-span-7 space-y-7">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="text-xs font-medium text-zinc-300">
              Flutter, Web &amp; AI Engineer
            </span>
            <span className="text-zinc-600">·</span>
            <span className="text-xs font-mono text-emerald-400">Available</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[4rem] font-semibold tracking-[-0.035em] leading-[1.06] text-zinc-100">
            Building smart{" "}
            <span className="bg-gradient-to-b from-zinc-100 to-zinc-500 bg-clip-text text-transparent">
              mobile, web &amp; AI products.
            </span>
          </h1>

          <p className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-xl">
            I&apos;m <span className="text-zinc-200 font-medium">Prince Kumar</span> — crafting
            production Flutter apps, modern Next.js web platforms, and AI-powered experiences.
          </p>

          {/* CTA Row */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#contact"
              className="px-6 py-3 rounded-full bg-zinc-100 text-zinc-950 text-sm font-semibold hover:bg-white transition inline-flex items-center gap-2 shadow-[0_0_25px_rgba(255,255,255,0.12)]"
            >
              Get in Touch
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="#projects"
              className="px-6 py-3 rounded-full border border-white/[0.1] bg-white/[0.03] text-zinc-200 text-sm font-medium hover:bg-white/[0.07] hover:border-white/20 transition"
            >
              View Projects
            </a>
          </div>

          {/* Hairline Stats */}
          <div className="pt-6 border-t border-white/[0.07] grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-xl">
            {[
              { val: "3+", label: "Years Exp." },
              { val: "50+", label: "Projects" },
              { val: "15+", label: "Technologies" },
              { val: "98%", label: "Satisfaction" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-semibold tracking-tight tabular-nums text-zinc-100">
                  {stat.val}
                </div>
                <div className="text-xs font-mono text-zinc-500 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column – Studio Portrait Frame */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[390px]">
            {/* Outer Apple-style anodized bezel */}
            <div className="relative rounded-[2rem] p-2.5 bg-gradient-to-b from-white/[0.11] via-white/[0.04] to-white/[0.02] border border-white/[0.12] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] group">
              <div className="relative aspect-[3/4] w-full rounded-[1.5rem] overflow-hidden bg-zinc-950 border border-white/[0.08]">
                {/* Top status pills */}
                <div className="absolute top-3.5 left-3.5 right-3.5 z-20 flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-zinc-950/70 backdrop-blur-xl border border-white/10 font-mono text-[11px] text-zinc-200">
                    Patna, IN
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-950/70 backdrop-blur-xl border border-emerald-500/25 text-[11px] text-emerald-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Open to work
                  </span>
                </div>

                {/* Real DSLR Studio Portrait */}
                <Image
                  src="/profile-studio.jpg"
                  alt="Prince Kumar"
                  fill
                  sizes="(max-width: 1024px) 90vw, 390px"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  priority
                />

                {/* Subtle bottom melt */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-[#09090b]/90 via-[#09090b]/45 to-transparent" />

                {/* Bottom glass dock */}
                <div className="absolute bottom-3.5 inset-x-3.5 z-20 flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-zinc-950/75 backdrop-blur-2xl border border-white/10">
                  <div>
                    <div className="text-xs font-semibold text-zinc-100 leading-tight">
                      Prince Kumar
                    </div>
                    <div className="font-mono text-[10px] text-zinc-400">
                      Flutter · Web · AI
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {TECH_STACK.slice(0, 4).map((t) => (
                      <span
                        key={t.name}
                        title={t.name}
                        className="w-7 h-7 rounded-lg bg-white/[0.06] border border-white/[0.09] flex items-center justify-center font-mono text-[10px] font-semibold text-zinc-200 hover:border-emerald-500/40 hover:text-emerald-300 transition-colors"
                      >
                        {t.code}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About"
        className="hidden sm:inline-flex items-center gap-1.5 absolute bottom-6 left-1/2 -translate-x-1/2 text-zinc-500 hover:text-zinc-200 transition text-xs font-mono"
      >
        <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
      </a>
    </section>
  );
}

// ─── About Bento Grid ─────────────────────────────────────────────────────────
function About() {
  return (
    <section id="about" className="py-28 border-t border-white/[0.06] bg-[#09090b]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/[0.08] bg-white/[0.03] text-xs font-mono uppercase tracking-widest text-zinc-400 mb-4">
            <Terminal className="w-3.5 h-3.5 text-emerald-400" />
            About Me
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-zinc-100 max-w-2xl leading-[1.12]">
            Engineering digital products with clarity and precision.
          </h2>
        </div>

        {/* 12-Col Apple-Style Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Main Story Card */}
          <SpotlightCard className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
                Profile
              </p>
              <p className="text-zinc-300 text-base sm:text-lg leading-relaxed">
                I&apos;m a passionate Flutter and Web Developer focused on building modern,
                scalable, and high-performance applications where clean visual design meets smooth,
                dependable engineering.
              </p>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                Across Flutter, Next.js, React, and TypeScript, I prioritize maintainable
                architecture, responsive layouts, and thoughtful micro-interactions. Outside of
                client work, I explore new design systems and sharpen full-stack tooling.
              </p>
            </div>

            <div className="space-y-6 pt-6 border-t border-white/[0.07]">
              <div className="grid grid-cols-3 gap-4">
                {[
                  { val: "45+", label: "Happy Clients" },
                  { val: "2.5K+", label: "Code Commits" },
                  { val: "500+", label: "GitHub Stars" },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="text-xl sm:text-2xl font-semibold tabular-nums text-zinc-100">
                      {s.val}
                    </div>
                    <div className="text-xs font-mono text-zinc-500 mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>

              <div>
                <a
                  href="/resumes.pdf"
                  download
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/[0.12] bg-white/[0.03] text-sm font-medium text-zinc-100 hover:bg-white/[0.08] transition"
                >
                  <Download className="w-4 h-4 text-emerald-400" />
                  Download Resume
                </a>
              </div>
            </div>
          </SpotlightCard>

          {/* Right Bento Stack */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-5">
            <SpotlightCard className="p-6 sm:p-7 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 shrink-0">
                <Code2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-zinc-100 mb-1">
                  Full-Cycle Execution
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  From UI architecture and state management to Firebase/Supabase backends and Play
                  Store deployment.
                </p>
              </div>
            </SpotlightCard>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <SpotlightCard className="p-6">
                <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-emerald-400 mb-4">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-semibold text-zinc-100 mb-1">Clean Code</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Modular, typed, and readable codebases built to evolve cleanly.
                </p>
              </SpotlightCard>

              <SpotlightCard className="p-6">
                <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-emerald-400 mb-4">
                  <Zap className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-semibold text-zinc-100 mb-1">Performance</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  60fps mobile interactions and fast web loading across every device.
                </p>
              </SpotlightCard>
            </div>

            <SpotlightCard className="p-6 grid grid-cols-3 text-center divide-x divide-white/[0.07]">
              {[
                { val: "100%", label: "Commitment" },
                { val: "24/7", label: "Support" },
                { val: "Fast", label: "Turnaround" },
              ].map((s) => (
                <div key={s.label} className="px-2">
                  <div className="text-xl font-semibold text-emerald-400 tabular-nums">
                    {s.val}
                  </div>
                  <div className="text-[11px] font-mono text-zinc-500 mt-1">{s.label}</div>
                </div>
              ))}
            </SpotlightCard>
          </div>
        </div>

        {/* Tech Stack Matrix */}
        <div className="mt-16 pt-12 border-t border-white/[0.06]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-7">
            <h3 className="text-sm font-mono uppercase tracking-widest text-zinc-400">
              Tech Stack &amp; Ecosystem
            </h3>
            <span className="text-xs text-zinc-500">
              Core tools powering mobile and web builds
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11 gap-3">
            {TECH_STACK.map((t) => (
              <div
                key={t.name}
                className="group rounded-xl studio-card px-3 py-4 flex flex-col items-center justify-center gap-2.5 hover:border-emerald-500/35 transition-all"
              >
                <span className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center font-mono text-xs font-semibold text-zinc-200 group-hover:text-emerald-300 group-hover:border-emerald-500/30 transition-colors">
                  {t.code}
                </span>
                <span className="text-[11px] text-zinc-400 group-hover:text-zinc-200 text-center transition-colors">
                  {t.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Skills ───────────────────────────────────────────────────────────────────
function Skills() {
  return (
    <section id="skills" className="py-28 border-t border-white/[0.06] bg-[#0b0b0e]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-14 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/[0.08] bg-white/[0.03] text-xs font-mono uppercase tracking-widest text-zinc-400 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            Technical Matrix
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-zinc-100">
            Skills &amp; Proficiency
          </h2>
          <p className="text-zinc-400 mt-3 text-sm sm:text-base">
            Depth across cross-platform mobile development, modern React/Next.js frontends, and
            cloud-backed APIs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((group) => (
            <SpotlightCard key={group.category} className="p-7 space-y-6">
              <div className="pb-4 border-b border-white/[0.06]">
                <h3 className="text-base font-semibold text-zinc-100">{group.category}</h3>
                <p className="text-xs text-zinc-500 mt-1">{group.subtitle}</p>
              </div>

              <div className="space-y-4">
                {group.skills.map((skill) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className="text-sm font-medium text-zinc-200">{skill.name}</span>
                        <span className="text-[11px] font-mono text-zinc-500">
                          {skill.years}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${LEVEL_STYLES[skill.level]}`}
                        >
                          {skill.level}
                        </span>
                        <span className="text-[11px] font-mono tabular-nums text-zinc-500 w-8 text-right">
                          {skill.pct}%
                        </span>
                      </div>
                    </div>

                    <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-500/80 to-emerald-300 transition-all duration-700"
                        style={{ width: `${skill.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Services ─────────────────────────────────────────────────────────────────
function Services() {
  return (
    <section id="services" className="py-28 border-t border-white/[0.06] bg-[#0b0b0e]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-14 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/[0.08] bg-white/[0.03] text-xs font-mono uppercase tracking-widest text-zinc-400 mb-4">
            <Code2 className="w-3.5 h-3.5 text-emerald-400" />
            Services
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-zinc-100 leading-[1.1]">
            Built for innovation.
            <br />
            <span className="text-zinc-500 font-normal">Engineered for results.</span>
          </h2>
          <p className="text-zinc-400 mt-4 text-sm sm:text-base">
            Focused solutions to take your mobile or web product from concept to polished launch.
          </p>
        </div>

        {/* Flagship Two */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {SERVICES.filter((s) => s.large).map((service) => {
            const Icon = service.icon;
            return (
              <SpotlightCard key={service.title} className="p-8 sm:p-9 group">
                <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-105 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-semibold text-zinc-100 tracking-tight mb-2.5">
                  {service.title}
                </h3>
                <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                  {service.desc}
                </p>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Bottom Four */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.filter((s) => !s.large).map((service) => {
            const Icon = service.icon;
            return (
              <SpotlightCard key={service.title} className="p-6 group">
                <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-emerald-400 mb-4 group-hover:border-emerald-500/30 transition-colors">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-base font-semibold text-zinc-100 mb-2">{service.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{service.desc}</p>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function Contact() {
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error" | "";
  }>({ message: "", type: "" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API unavailable; ignore gracefully
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);

    try {
      await addDoc(collection(db, "contacts"), {
        name: form.name,
        email: form.email,
        message: form.message,
        createdAt: new Date().toISOString(),
      });

      setSent(true);
      setToast({
        message: "Message sent successfully. I'll reply soon.",
        type: "success",
      });
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.error(error);
      setToast({
        message: "Failed to send message. Please email me directly.",
        type: "error",
      });
    } finally {
      setSubmitting(false);
      setTimeout(() => {
        setToast({ message: "", type: "" });
      }, 3500);
    }
  };

  return (
    <section id="contact" className="py-28 border-t border-white/[0.06] bg-[#09090b]">
      {toast.message && (
        <div
          role="status"
          className={`fixed top-20 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl border backdrop-blur-xl text-sm shadow-2xl ${toast.type === "success"
            ? "bg-zinc-950/90 border-emerald-500/40 text-emerald-200"
            : "bg-zinc-950/90 border-red-500/40 text-red-200"
            }`}
        >
          <span
            className={`w-2 h-2 rounded-full ${toast.type === "success" ? "bg-emerald-400" : "bg-red-400"
              }`}
          />
          {toast.message}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-14 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/[0.08] bg-white/[0.03] text-xs font-mono uppercase tracking-widest text-zinc-400 mb-4">
            <Mail className="w-3.5 h-3.5 text-emerald-400" />
            Contact
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-zinc-100">
            Let&apos;s build something remarkable.
          </h2>
          <p className="text-zinc-400 mt-3 text-sm sm:text-base">
            Have an app idea, product launch, or engineering role in mind? Drop a message below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form */}
          <SpotlightCard className="lg:col-span-7 p-7 sm:p-9">
            {sent && (
              <div className="mb-6 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-200 px-4 py-3 text-sm flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                Message received! I&apos;ll get back to you shortly.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    required
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-white/[0.03] border border-white/[0.09] rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-emerald-400/50 transition"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@company.com"
                    value={form.email}
                    required
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-white/[0.03] border border-white/[0.09] rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-emerald-400/50 transition"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                  Project Details
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Tell me about your product, timeline, or role..."
                  value={form.message}
                  required
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-white/[0.03] border border-white/[0.09] rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-emerald-400/50 transition resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto px-7 py-3 rounded-full bg-zinc-100 text-zinc-950 text-sm font-semibold hover:bg-white transition inline-flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                {submitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </SpotlightCard>

          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-4">
            {[
              {
                label: "Email",
                value: "prince85656@gmail.com",
                icon: Mail,
                copyable: true,
              },
              {
                label: "Phone",
                value: "+91 9798677908",
                icon: Phone,
                copyable: true,
              },
              {
                label: "Location",
                value: "Patna, Bihar, India",
                icon: MapPin,
                copyable: false,
              },
            ].map((item) => {
              const Icon = item.icon;
              const isCopied = copiedField === item.label;
              return (
                <SpotlightCard
                  key={item.label}
                  className="p-5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-emerald-400 shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                        {item.label}
                      </div>
                      <div className="text-sm font-medium text-zinc-100 truncate">
                        {item.value}
                      </div>
                    </div>
                  </div>

                  {item.copyable && (
                    <button
                      type="button"
                      onClick={() => handleCopy(item.label, item.value)}
                      className="px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] text-xs font-mono text-zinc-300 inline-flex items-center gap-1.5 shrink-0 transition"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-zinc-400" />
                          Copy
                        </>
                      )}
                    </button>
                  )}
                </SpotlightCard>
              );
            })}

            {/* Social Cards */}
            <div className="grid grid-cols-2 gap-4 pt-1">
              {SOCIAL_LINKS.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <SpotlightCard className="p-4 flex items-center justify-between gap-3 group">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-zinc-200 group-hover:text-emerald-400 transition-colors shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-zinc-100">{s.name}</div>
                          <div className="text-[11px] font-mono text-zinc-500 truncate">
                            @{s.handle}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-zinc-200 shrink-0 transition" />
                    </SpotlightCard>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="bg-[#09090b] border-t border-white/[0.06] py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.06]">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <a href="#hero" className="inline-flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center font-mono text-xs text-emerald-400">
                &lt;/&gt;
              </span>
              <span className="text-base font-semibold tracking-tight text-zinc-100">
                Prince Kumar
              </span>
            </a>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-sm">
              Flutter &amp; Full-Stack Developer crafting reliable mobile apps and refined web
              interfaces from Patna, India.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {NAV.map((n) => (
                <li key={n.label}>
                  <a
                    href={n.href}
                    className="text-sm text-zinc-400 hover:text-zinc-100 transition-colors"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-4">
              Connect
            </h4>
            <p className="text-sm text-zinc-400">prince85656@gmail.com</p>
            <p className="text-sm text-zinc-400">+91 9798677908 · Patna, Bihar, India</p>
            <div className="flex items-center gap-2.5 pt-2">
              {SOCIAL_LINKS.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className="w-9 h-9 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-zinc-300 hover:border-emerald-500/40 hover:text-emerald-300 transition"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs font-mono text-zinc-500">
          <span>© {new Date().getFullYear()} Prince Kumar. All rights reserved.</span>
          <span>Built with Next.js &amp; Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function Home() {
  const [activeNav, setActiveNav] = useState("");

  useEffect(() => {
    const sections = NAV.map((n) => ({
      label: n.label,
      el: document.querySelector(n.href),
    }));
    const onScroll = () => {
      for (const s of [...sections].reverse()) {
        if (s.el && window.scrollY >= (s.el as HTMLElement).offsetTop - 120) {
          setActiveNav(s.label);
          return;
        }
      }
      setActiveNav("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="bg-[#09090b] text-zinc-100 min-h-screen font-sans">
      <Navbar active={activeNav} />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Services />
      <Contact />
      <Footer />
    </div>
  );
}
