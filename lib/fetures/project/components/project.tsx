"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Bot, Globe, Lock, ShieldAlert, Smartphone, Layers, X } from "lucide-react";
import { SpotlightCard } from "@/lib/components/spotlight-card";

type ProjectCategory = "Mobile Apps" | "Web Apps" | "AI & Automation";

type Project = {
  title: string;
  slug: string;
  desc: string;
  category: ProjectCategory;
  badge: string;
  stack: string[];
  img: string;
  restricted?: boolean;
};

const PROJECTS: Project[] = [
  {
    title: "LOOH",
    slug: "looh",
    desc: "Hostel discovery and booking platform enabling students to search rooms, earn Looh Coins, spin rewards, and trigger SOS alerts.",
    category: "Mobile Apps",
    badge: "Play Store Live",
    stack: ["Flutter", "Dart", "Supabase", "Firebase"],
    img: "/project-images/looh.png",
  },
  {
    title: "LOOH Partners App",
    slug: "partner-app",
    desc: "Real-time hostel operations app for owners to manage live bookings, room inventory, student fees, subscriptions, and payouts.",
    category: "Mobile Apps",
    badge: "Play Store Live",
    stack: ["Flutter", "Node.js", "Supabase", "Firebase"],
    img: "/project-images/looh-partner/looh-partner-icon.png",
  },
  {
    title: "Focus Vidyapeeth",
    slug: "focus-vidyapeeth",
    desc: "EdTech learning app for Class 10–12, JEE & NEET students featuring structured courses, recorded classes, mock tests, and analytics.",
    category: "Mobile Apps",
    badge: "Play Store Live",
    stack: ["Flutter", "Dart", "Firebase", "REST APIs"],
    img: "/project-images/focus-vidyapeeth/focus-vidyapeeth-icon3.jpeg",
  },
  {
    title: "K.P. Sinha Memorial Hospital",
    slug: "city-care",
    desc: "Full-stack Next.js hospital web platform for K.P. Sinha Memorial Hospital featuring online appointment booking, doctor profiles, patient portal, and 24×7 emergency access.",
    category: "Web Apps",
    badge: "Live on Vercel",
    stack: ["Next.js", "React", "TypeScript", "Cloudinary"],
    img: "/project-images/city-care/hospital.png",
  },
  {
    title: "Looh Hostels Meta Ads AI Agent",
    slug: "meta-ads-ai-agent",
    desc: "Multi-agent n8n automation with Claude Researcher, Strategy & Creative Designer agents, OpenAI image generation, Cloudinary & Meta Graph API upload pipelines, and human review gates.",
    category: "AI & Automation",
    badge: "n8n Multi-Agent",
    stack: ["n8n", "Claude AI", "OpenAI", "Meta Graph API"],
    img: "/project-images/meta-ads-agent/chat-demo.jpg",
  },
  {
    title: "LOOH Admin",
    slug: "looh-admin",
    desc: "Internal operations console with real-time booking telemetry, partner verification workflows, and custom financial reporting.",
    category: "Web Apps",
    badge: "Confidential",
    stack: ["Next.js", "TypeScript", "Supabase"],
    img: "/project-images/looh.png",
    restricted: true,
  },
  {
    title: "LOOH Admin Dashboard",
    slug: "looh-admin-dashboard",
    desc: "Executive analytics workspace and unified design system powering multi-role administration and revenue insights.",
    category: "Web Apps",
    badge: "Confidential",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    img: "/project-images/looh.png",
    restricted: true,
  },
];

const FILTERS = ["All", "Mobile Apps", "Web Apps", "AI & Automation"] as const;
type Filter = (typeof FILTERS)[number];

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const [restrictedProject, setRestrictedProject] = useState<Project | null>(null);

  const filtered =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  useEffect(() => {
    if (!restrictedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setRestrictedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [restrictedProject]);

  return (
    <section id="projects" className="py-28 border-t border-white/[0.06] bg-[#09090b]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/[0.08] bg-white/[0.03] text-xs font-mono uppercase tracking-widest text-zinc-400 mb-4">
              <Layers className="w-3.5 h-3.5 text-emerald-400" />
              Selected Work
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-zinc-100">
              Featured Projects
            </h2>
            <p className="text-zinc-400 mt-3 max-w-xl text-sm sm:text-base">
              Production mobile applications and web platforms engineered for speed, reliability, and scale.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="inline-flex p-1 rounded-full bg-white/[0.03] border border-white/[0.08] self-start md:self-auto">
            {FILTERS.map((tag) => {
              const active = filter === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setFilter(tag)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                    active
                      ? "bg-zinc-100 text-zinc-950 shadow-sm"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => {
            const CategoryIcon =
              project.category === "AI & Automation"
                ? Bot
                : project.category === "Web Apps"
                  ? Globe
                  : Smartphone;
            const cardContent = (
              <SpotlightCard className="h-full flex flex-col group cursor-pointer hover:-translate-y-1">
                {/* Media */}
                <div className="relative h-56 w-full overflow-hidden bg-zinc-950 border-b border-white/[0.06]">
                  <Image
                    src={project.img}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/25 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-950/80 backdrop-blur-md border border-white/10 text-[11px] font-mono text-zinc-300">
                      <CategoryIcon className="w-3 h-3 text-emerald-400" />
                      {project.category}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full backdrop-blur-md border text-[11px] font-medium ${
                        project.restricted
                          ? "bg-zinc-950/85 border-white/10 text-zinc-300"
                          : "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                      }`}
                    >
                      {project.restricted ? (
                        <Lock className="w-3 h-3 text-zinc-400" />
                      ) : (
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      )}
                      {project.badge}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-lg font-semibold tracking-tight text-zinc-100 group-hover:text-white transition-colors">
                        {project.title}
                      </h3>
                      <span className="w-8 h-8 rounded-full border border-white/[0.08] bg-white/[0.02] flex items-center justify-center text-zinc-400 group-hover:border-emerald-500/40 group-hover:text-emerald-300 group-hover:bg-emerald-500/10 transition-all shrink-0">
                        {project.restricted ? (
                          <Lock className="w-3.5 h-3.5" />
                        ) : (
                          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        )}
                      </span>
                    </div>
                    <p className="text-zinc-400 text-sm leading-relaxed mt-2.5 line-clamp-3">
                      {project.desc}
                    </p>
                  </div>

                  {/* Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/[0.05]">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-md bg-white/[0.03] border border-white/[0.06] text-[11px] font-mono text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            );

            if (project.restricted) {
              return (
                <button
                  key={project.slug}
                  type="button"
                  onClick={() => setRestrictedProject(project)}
                  className="text-left h-full"
                >
                  {cardContent}
                </button>
              );
            }

            return (
              <Link key={project.slug} href={`/projects/${project.slug}`} className="block h-full">
                {cardContent}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Custom Studio Modal for Restricted Projects */}
      {restrictedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          onClick={() => setRestrictedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="restricted-modal-title"
        >
          <div
            className="relative w-full max-w-md rounded-2xl bg-[#111114] border border-white/15 p-6 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setRestrictedProject(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-8 h-8 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/[0.08] transition"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 mb-4">
              <ShieldAlert className="w-5 h-5" />
            </div>

            <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500 mb-1">
              Confidential Case Study
            </p>
            <h3
              id="restricted-modal-title"
              className="text-xl font-semibold text-zinc-100 tracking-tight"
            >
              {restrictedProject.title}
            </h3>

            <p className="text-sm text-zinc-400 leading-relaxed mt-3">
              This project contains confidential company operations and internal tooling. Due to privacy and NDA policies, live screens and source code cannot be published openly.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="#contact"
                onClick={() => setRestrictedProject(null)}
                className="flex-1 text-center px-4 py-2.5 rounded-full bg-zinc-100 text-zinc-950 text-sm font-medium hover:bg-white transition"
              >
                Request Walkthrough
              </a>
              <button
                type="button"
                onClick={() => setRestrictedProject(null)}
                className="px-4 py-2.5 rounded-full border border-white/10 text-zinc-300 text-sm hover:bg-white/[0.05] transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
