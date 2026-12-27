"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Download,
  Globe,
  Layers,
  Maximize2,
  ShieldCheck,
  Smartphone,
  Star,
  X,
} from "lucide-react";
import { SpotlightCard } from "@/lib/components/spotlight-card";

export type ProjectFeature = {
  title: string;
  desc: string;
  longDesc: string;
  image: string;
  accent?: string;
};

export type ProjectStat = {
  label: string;
  value: string;
  kind: "downloads" | "rating" | "region" | "uptime";
};

export type ProjectFlowStep = {
  step: string;
  title: string;
  desc: string;
};

export type ProjectDetailData = {
  title: string;
  subtitle: string;
  tag: string;
  longDesc: string;
  year: string;
  role: string;
  platform: string;
  liveUrl?: string;
  liveLabel?: string;
  previewMode?: "mobile" | "web";
  stats: ProjectStat[];
  features: ProjectFeature[];
  tech: string[];
  screenshots: string[];
  appFlow: ProjectFlowStep[];
};

const STAT_ICONS = {
  downloads: Download,
  rating: Star,
  region: Globe,
  uptime: ShieldCheck,
};

export function ProjectDetailView({ project }: { project: ProjectDetailData }) {
  const uniqueScreenshots = Array.from(new Set(project.screenshots));
  const [activeScreen, setActiveScreen] = useState(0);
  const [activeFeature, setActiveFeature] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const currentScreen = uniqueScreenshots[activeScreen] ?? uniqueScreenshots[0];
  const currentFeature = project.features[activeFeature] ?? project.features[0];
  const isWeb = project.previewMode === "web";
  const ctaLabel = project.liveLabel ?? "Play Store";

  const prevScreen = () =>
    setActiveScreen((prev) => (prev - 1 + uniqueScreenshots.length) % uniqueScreenshots.length);
  const nextScreen = () =>
    setActiveScreen((prev) => (prev + 1) % uniqueScreenshots.length);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft")
        setActiveScreen((prev) => (prev - 1 + uniqueScreenshots.length) % uniqueScreenshots.length);
      if (e.key === "ArrowRight")
        setActiveScreen((prev) => (prev + 1) % uniqueScreenshots.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, uniqueScreenshots.length]);

  return (
    <main className="min-h-screen bg-[#09090b] text-zinc-100">
      {/* Top Studio Navbar */}
      <nav className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#09090b]/80 backdrop-blur-2xl">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-400 hover:text-zinc-100 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Portfolio
          </Link>

          <span className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/[0.08] bg-white/[0.03] font-mono text-[11px] uppercase tracking-widest text-zinc-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            {project.tag} · {project.year}
          </span>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-zinc-100 text-zinc-950 text-xs font-medium hover:bg-white transition"
            >
              {ctaLabel}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          ) : (
            <Link
              href="/#contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-zinc-100 text-zinc-950 text-xs font-medium hover:bg-white transition"
            >
              Request Demo
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="absolute inset-0 studio-grid opacity-40 pointer-events-none" />
        <div
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[720px] h-[360px] rounded-full pointer-events-none blur-[120px]"
          style={{ background: "rgba(52, 211, 153, 0.08)" }}
        />

        <div className="relative max-w-6xl mx-auto px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] text-xs font-mono text-zinc-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {project.role} · {project.platform}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em] leading-[1.06] text-zinc-100">
              {project.title}{" "}
              <span className="text-zinc-500 font-normal">{project.subtitle}</span>
            </h1>

            <p className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-2xl">
              {project.longDesc}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-100 text-zinc-950 text-sm font-medium hover:bg-white transition"
                >
                  Open {ctaLabel}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
              <a
                href="#device-showcase"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/[0.1] bg-white/[0.03] text-zinc-200 text-sm font-medium hover:bg-white/[0.07] transition"
              >
                <Smartphone className="w-4 h-4 text-emerald-400" />
                {isWeb ? "Inspect Visuals" : "Inspect UI Screens"} ({uniqueScreenshots.length})
              </a>
            </div>
          </div>

          {/* Right Studio Preview */}
          <div className="lg:col-span-5 flex justify-center">
            {isWeb ? (
              <div className="w-full rounded-2xl p-2 bg-zinc-900/90 border border-white/15 shadow-[0_30px_90px_rgba(0,0,0,0.7)]">
                <div className="flex items-center justify-between px-3 py-2 border-b border-white/[0.08]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  </div>
                  <span className="font-mono text-[10px] text-zinc-400 truncate max-w-[200px]">
                    {project.liveUrl
                      ? project.liveUrl.replace(/^https?:\/\//, "")
                      : project.platform}
                  </span>
                </div>
                <div className="relative aspect-[16/11] w-full rounded-b-xl overflow-hidden bg-zinc-950">
                  <Image
                    src={currentScreen}
                    alt={`${project.title} preview`}
                    fill
                    sizes="(max-width: 1024px) 90vw, 480px"
                    className="object-cover"
                    priority
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Open fullscreen preview"
                    className="absolute bottom-3 right-3 px-2.5 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[11px] font-mono text-zinc-200 inline-flex items-center gap-1.5 hover:bg-black transition"
                  >
                    <Maximize2 className="w-3 h-3 text-emerald-400" />
                    {String(activeScreen + 1).padStart(2, "0")}/
                    {String(uniqueScreenshots.length).padStart(2, "0")}
                  </button>
                </div>
              </div>
            ) : (
              <div className="relative w-[260px] sm:w-[280px] rounded-[2.5rem] p-2.5 bg-zinc-900/90 border border-white/15 shadow-[0_30px_90px_rgba(0,0,0,0.7)]">
                <div className="relative aspect-[9/19] w-full rounded-[2rem] overflow-hidden bg-zinc-950 border border-white/10">
                  <Image
                    src={currentScreen}
                    alt={`${project.title} preview`}
                    fill
                    sizes="280px"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent pointer-events-none" />
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Open fullscreen preview"
                    className="absolute bottom-3 right-3 px-2.5 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[11px] font-mono text-zinc-200 inline-flex items-center gap-1.5 hover:bg-black transition"
                  >
                    <Maximize2 className="w-3 h-3 text-emerald-400" />
                    {String(activeScreen + 1).padStart(2, "0")}/
                    {String(uniqueScreenshots.length).padStart(2, "0")}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-b border-white/[0.06] bg-[#0b0b0e]">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/[0.06]">
          {project.stats.map((stat) => {
            const Icon = STAT_ICONS[stat.kind];
            return (
              <div key={stat.label} className="px-6 py-8 flex flex-col items-center text-center gap-1.5">
                <Icon className="w-4 h-4 text-emerald-400 mb-1" />
                <span className="text-2xl sm:text-3xl font-semibold tracking-tight tabular-nums text-zinc-100">
                  {stat.value}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Device Showcase */}
      <section id="device-showcase" className="max-w-6xl mx-auto px-6 py-20 border-b border-white/[0.06]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <SectionLabel>Interactive Preview</SectionLabel>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-100">
              Walk through the live interface
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevScreen}
              aria-label="Previous screen"
              className="w-9 h-9 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-zinc-300 hover:bg-white/[0.08] transition"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-mono text-xs text-zinc-400 px-2 tabular-nums">
              {String(activeScreen + 1).padStart(2, "0")} /{" "}
              {String(uniqueScreenshots.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={nextScreen}
              aria-label="Next screen"
              className="w-9 h-9 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-zinc-300 hover:bg-white/[0.08] transition"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="ml-2 px-3.5 py-2 rounded-full border border-white/10 bg-white/[0.03] text-xs text-zinc-300 hover:bg-white/[0.08] transition inline-flex items-center gap-1.5"
            >
              <Maximize2 className="w-3.5 h-3.5 text-emerald-400" />
              Expand
            </button>
          </div>
        </div>

        {/* Horizontal Filmstrip */}
        <div className="flex gap-3 overflow-x-auto pb-4 snap-x">
          {uniqueScreenshots.map((src, i) => {
            const isSelected = i === activeScreen;
            return (
              <button
                key={src}
                type="button"
                onClick={() => setActiveScreen(i)}
                className={`relative shrink-0 rounded-xl overflow-hidden border transition-all snap-start ${
                  isWeb ? "w-56 sm:w-64 aspect-[16/10]" : "w-28 sm:w-32 aspect-[9/18]"
                } ${
                  isSelected
                    ? "border-emerald-400 ring-2 ring-emerald-400/20 scale-[1.02]"
                    : "border-white/[0.08] opacity-60 hover:opacity-100"
                }`}
              >
                <Image
                  src={src}
                  alt={`${project.title} screen ${i + 1}`}
                  fill
                  sizes="128px"
                  className="object-cover"
                />
                <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/75 font-mono text-[10px] text-zinc-200">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* End-to-End App Flow */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-b border-white/[0.06]">
        <SectionLabel>Architecture & Flow</SectionLabel>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-100 mb-10">
          End-to-end user journey
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {project.appFlow.map((item) => (
            <SpotlightCard key={item.step} className="p-6">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center font-mono text-xs font-semibold text-emerald-300">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-semibold text-zinc-100 text-base mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-b border-white/[0.06]">
        <SectionLabel>Capabilities</SectionLabel>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-100 mb-8">
          Core modules & integrations
        </h2>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.features.map((f, i) => {
            const active = i === activeFeature;
            return (
              <button
                key={f.title}
                type="button"
                onClick={() => setActiveFeature(i)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all border ${
                  active
                    ? "bg-zinc-100 text-zinc-950 border-zinc-100"
                    : "bg-white/[0.03] text-zinc-400 border-white/[0.08] hover:text-zinc-100 hover:border-white/20"
                }`}
              >
                {f.title}
              </button>
            );
          })}
        </div>

        <SpotlightCard className="grid md:grid-cols-12 overflow-hidden">
          <div className="md:col-span-7 p-8 sm:p-10 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-400 mb-3">
              <Layers className="w-3.5 h-3.5" />
              Module Spotlight
            </div>
            <h3 className="text-2xl font-semibold tracking-tight text-zinc-100 mb-3">
              {currentFeature.title}
            </h3>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              {currentFeature.longDesc}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] font-mono text-[11px] text-zinc-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="md:col-span-5 relative min-h-[260px] border-t md:border-t-0 md:border-l border-white/[0.08] bg-zinc-950">
            <Image
              src={currentFeature.image}
              alt={currentFeature.title}
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#09090b]/60 via-transparent to-transparent" />
          </div>
        </SpotlightCard>
      </section>

      {/* Gallery */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-b border-white/[0.06]">
        <div className="flex items-end justify-between gap-4 mb-10">
          <div>
            <SectionLabel>Screen Gallery</SectionLabel>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-100">
              All application screens
            </h2>
          </div>
          <span className="font-mono text-xs text-zinc-500">
            {uniqueScreenshots.length} screens
          </span>
        </div>

        <div
          className={`grid gap-4 ${
            isWeb
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-2"
              : "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
          }`}
        >
          {uniqueScreenshots.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => {
                setActiveScreen(i);
                setLightboxOpen(true);
              }}
              className={`group relative rounded-2xl overflow-hidden border transition-all text-left ${
                isWeb ? "aspect-[16/10]" : "aspect-[9/17]"
              } ${
                i === activeScreen
                  ? "border-emerald-400/70 ring-2 ring-emerald-400/20"
                  : "border-white/[0.08] hover:border-white/25"
              }`}
            >
              <Image
                src={src}
                alt={`${project.title} screenshot ${i + 1}`}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between">
                <span className="font-mono text-[10px] text-zinc-300">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Maximize2 className="w-3.5 h-3.5 text-zinc-300 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Tech & Details + CTA */}
      <section className="max-w-6xl mx-auto px-6 py-20 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <SpotlightCard className="p-7">
            <SectionLabel>Tech Stack</SectionLabel>
            <h3 className="text-xl font-semibold text-zinc-100 mb-5">Built with</h3>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3.5 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] font-mono text-xs text-zinc-200"
                >
                  {t}
                </span>
              ))}
            </div>
          </SpotlightCard>

          <SpotlightCard className="p-7">
            <SectionLabel>Metadata</SectionLabel>
            <h3 className="text-xl font-semibold text-zinc-100 mb-5">Project details</h3>
            <div className="divide-y divide-white/[0.06]">
              {[
                { label: "Year", value: project.year },
                { label: "Role", value: project.role },
                { label: "Platform", value: project.platform },
                { label: "Category", value: project.tag },
              ].map((row) => (
                <div key={row.label} className="py-2.5 flex items-center justify-between text-sm">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    {row.label}
                  </span>
                  <span className="text-zinc-200 font-medium">{row.value}</span>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>

        {/* CTA Banner */}
        <SpotlightCard className="p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-emerald-400 mb-2">
              Next Step
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-100">
              Want to build a product like this?
            </h2>
            <p className="text-zinc-400 text-sm mt-2">
              {project.liveUrl
                ? isWeb
                  ? "Explore the live website or get in touch for your next web or mobile build."
                  : "Explore the live release on Google Play or get in touch for your next mobile or web build."
                : "Interested in a custom AI agent or automation workflow? Let's discuss your use case."}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-100 text-zinc-950 text-sm font-medium hover:bg-white transition"
              >
                {ctaLabel}
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/15 bg-white/[0.03] text-zinc-200 text-sm font-medium hover:bg-white/[0.07] transition"
            >
              Contact Prince
            </Link>
          </div>
        </SpotlightCard>
      </section>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 w-10 h-10 rounded-full border border-white/15 bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prevScreen();
            }}
            aria-label="Previous screenshot"
            className="absolute left-4 sm:left-8 w-11 h-11 rounded-full border border-white/15 bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            className={`relative rounded-2xl overflow-hidden border border-white/15 bg-zinc-950 shadow-2xl ${
              isWeb
                ? "w-[90vw] max-w-4xl aspect-[16/10]"
                : "h-[82vh] aspect-[9/18] max-w-[90vw]"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={currentScreen}
              alt={`${project.title} screen ${activeScreen + 1}`}
              fill
              sizes="90vw"
              className="object-contain"
            />
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/75 border border-white/10 font-mono text-xs text-zinc-200">
              {String(activeScreen + 1).padStart(2, "0")} /{" "}
              {String(uniqueScreenshots.length).padStart(2, "0")}
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              nextScreen();
            }}
            aria-label="Next screenshot"
            className="absolute right-4 sm:right-8 w-11 h-11 rounded-full border border-white/15 bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </main>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-emerald-400 mb-3 flex items-center gap-2.5">
      <span className="inline-block w-4 h-px bg-emerald-400/70" />
      {children}
    </p>
  );
}
