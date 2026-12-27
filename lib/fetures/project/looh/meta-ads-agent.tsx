"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Brain,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Image as ImageIcon,
  Maximize2,
  MessageSquare,
  Search,
  ShieldCheck,
  Sparkles,
  Terminal,
  UploadCloud,
  Workflow,
  X,
} from "lucide-react";
import { SpotlightCard } from "@/lib/components/spotlight-card";

type CanvasTab = {
  id: string;
  label: string;
  tag: string;
  src: string;
  caption: string;
};

const CANVAS_TABS: CanvasTab[] = [
  {
    id: "chat",
    label: "Live Chat Ops",
    tag: "6.514s Execution",
    src: "/project-images/meta-ads-agent/chat-demo.jpg",
    caption: "LOOH HOSTELS Meta Ads AI Manager responding in real time via n8n Chat UI.",
  },
  {
    id: "orchestrator",
    label: "Multi-Agent Graph",
    tag: "4 AI Agents",
    src: "/project-images/meta-ads-agent/workflow-executed.jpg",
    caption: "Active green execution path across Chat Trigger, Claude AI Agent, and Simple Memory.",
  },
  {
    id: "image-gen",
    label: "Image Gen Pipeline",
    tag: "Sub-Workflow 01",
    src: "/project-images/meta-ads-agent/subworkflow-image-gen.jpg",
    caption: "Looh Image Generation & Upload: OpenAI API → Base64 File → Cloudinary CDN.",
  },
  {
    id: "meta-upload",
    label: "Meta Hash Upload",
    tag: "Sub-Workflow 02",
    src: "/project-images/meta-ads-agent/subworkflow-meta-upload.jpg",
    caption: "Download & Upload Ad Image to Meta: Fetch creative → POST graph.facebook.com → Image Hash.",
  },
  {
    id: "full-canvas",
    label: "Full Topology",
    tag: "12+ Tools · 3 HITL",
    src: "/project-images/meta-ads-agent/workflow.jpg",
    caption: "Complete node topology including all Meta Marketing Graph API endpoints and review gates.",
  },
];

type AgentNode = {
  id: string;
  name: string;
  role: string;
  model: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
  summary: string;
  tools: string[];
  linkedTabIndex: number;
};

const AGENT_NODES: AgentNode[] = [
  {
    id: "orchestrator",
    name: "Main Meta Ads AI Agent",
    role: "Root Orchestrator & Router",
    model: "Anthropic Claude + Simple Memory",
    badge: "Orchestrator",
    icon: Bot,
    summary:
      "Receives natural-language prompts via n8n Chat Trigger, maintains session context with Simple Memory, delegates tasks to specialist sub-agents, and executes Meta Graph API reads/writes.",
    tools: [
      "Meta Ads Performance (GET)",
      "Meta Ads Campaigns (GET)",
      "Meta Location Targeting (GET)",
      "Create Campaign (POST · HITL)",
      "Create Ad Creative & Ad (POST · HITL)",
      "Update Ad Set (POST · HITL)",
    ],
    linkedTabIndex: 1,
  },
  {
    id: "researcher",
    name: "Researcher Agent",
    role: "Market & Competitor Intelligence",
    model: "Anthropic Claude",
    badge: "Sub-Agent 01",
    icon: Search,
    summary:
      "Runs external HTTP API lookups to gather hostel market trends, competitor ad angles, and audience insights before strategy planning begins.",
    tools: ["Anthropic Chat Model", "External Research HTTP API (POST)"],
    linkedTabIndex: 4,
  },
  {
    id: "strategy",
    name: "Strategy Agent",
    role: "Campaign & Funnel Architect",
    model: "Anthropic Claude",
    badge: "Sub-Agent 02",
    icon: Brain,
    summary:
      "Designs campaign objectives, geographic targeting, ad set budgets, and conversion copy tailored to student hostel bookings.",
    tools: ["Anthropic Chat Model", "Campaign Blueprinting", "Budget & Targeting Logic"],
    linkedTabIndex: 4,
  },
  {
    id: "creative",
    name: "Creative Designer Agent",
    role: "Visual Ad Production Pipeline",
    model: "Anthropic Claude",
    badge: "Sub-Agent 03",
    icon: ImageIcon,
    summary:
      "Generates ad visuals through the Looh Image Generation sub-workflow (OpenAI + Cloudinary) and hands off assets to the Meta Image Hash upload sub-workflow.",
    tools: [
      "Looh Image Generation & Upload",
      "Download & Upload Ad Image to Meta",
      "OpenAI Image API + Cloudinary",
    ],
    linkedTabIndex: 2,
  },
];

const SUB_PIPELINES = [
  {
    id: "img-gen",
    title: "Looh Image Generation & Upload",
    subtitle: "Triggered by Creative Designer Agent",
    tabIndex: 2,
    steps: [
      { label: "Trigger", detail: "Executed by Parent Workflow", icon: Workflow },
      { label: "OpenAI", detail: "POST api.openai.com (Image Gen)", icon: Sparkles },
      { label: "Convert", detail: "Move Base64 String to File", icon: Cpu },
      { label: "Cloudinary", detail: "Upload Asset from File Data", icon: UploadCloud },
      { label: "Return", detail: "Edit Fields (Hosted URL)", icon: Terminal },
    ],
  },
  {
    id: "meta-hash",
    title: "Download & Upload Ad Image to Meta",
    subtitle: "Prepares creative hash for Meta Ads Manager",
    tabIndex: 3,
    steps: [
      { label: "Trigger", detail: "Executed by Parent Workflow", icon: Workflow },
      { label: "Download", detail: "Download Generated Ad Image", icon: Globe },
      { label: "Meta API", detail: "POST graph.facebook.com/adimages", icon: UploadCloud },
      { label: "Hash", detail: "Return Meta Image Hash", icon: Terminal },
    ],
  },
];

const HITL_GATES = [
  {
    node: "Chat · Human Review",
    action: "Create Campaign",
    desc: "Pauses via 'Send and wait' before committing any new campaign structure or budget on Meta.",
  },
  {
    node: "Chat3 · Human Review",
    action: "Create Ad Creative & Ad",
    desc: "Requires explicit human sign-off on generated visuals, copy, and Meta image hash before publishing.",
  },
  {
    node: "Chat2 · Human Review",
    action: "Update Ad Set",
    desc: "Verifies bid, audience, or status modifications with the operator prior to live Graph API mutation.",
  },
];

export default function MetaAdsAgentDetails() {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedAgentId, setSelectedAgentId] = useState<string>("orchestrator");
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const currentTab = CANVAS_TABS[activeTab] ?? CANVAS_TABS[0];
  const selectedAgent =
    AGENT_NODES.find((a) => a.id === selectedAgentId) ?? AGENT_NODES[0];
  const SelectedAgentIcon = selectedAgent.icon;

  const prevSlide = () =>
    setActiveTab((prev) => (prev - 1 + CANVAS_TABS.length) % CANVAS_TABS.length);
  const nextSlide = () =>
    setActiveTab((prev) => (prev + 1) % CANVAS_TABS.length);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft")
        setActiveTab((prev) => (prev - 1 + CANVAS_TABS.length) % CANVAS_TABS.length);
      if (e.key === "ArrowRight")
        setActiveTab((prev) => (prev + 1) % CANVAS_TABS.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen]);

  return (
    <main className="min-h-screen bg-[#09090b] text-zinc-100">
      {/* Top Studio Bar */}
      <nav className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#09090b]/85 backdrop-blur-2xl">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-400 hover:text-zinc-100 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Portfolio
          </Link>

          <span className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 font-mono text-[11px] uppercase tracking-widest text-emerald-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Multi-Agent AI · n8n
          </span>

          <Link
            href="/#contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-zinc-100 text-zinc-950 text-xs font-medium hover:bg-white transition"
          >
            Request Demo
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </nav>

      {/* Hero: AI Agent Control Center */}
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="absolute inset-0 studio-grid opacity-50 pointer-events-none" />
        <div
          className="absolute -top-44 left-1/2 -translate-x-1/2 w-[820px] h-[380px] rounded-full pointer-events-none blur-[130px]"
          style={{ background: "rgba(52, 211, 153, 0.11)" }}
        />

        <div className="relative max-w-6xl mx-auto px-6 py-14 lg:py-20 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] text-xs font-mono text-zinc-300">
                <Bot className="w-3.5 h-3.5 text-emerald-400" />
                Looh Hostels · Autonomous Ad Ops
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.035em] leading-[1.06] text-zinc-100">
                Meta Ads{" "}
                <span className="bg-gradient-to-b from-emerald-300 to-emerald-500 bg-clip-text text-transparent">
                  Multi-Agent
                </span>{" "}
                Automation
              </h1>

              <p className="text-zinc-400 text-base leading-relaxed">
                A chat-driven n8n multi-agent system that handles market research, campaign strategy,
                OpenAI ad creative generation, Cloudinary hosting, and Meta Graph API execution —
                protected by 3 Human-in-the-Loop approval gates.
              </p>

              {/* Agent Telemetry Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {[
                  { val: "4", label: "AI Agents" },
                  { val: "3", label: "Workflows" },
                  { val: "3 HITL", label: "Safety Gates" },
                  { val: "6.5s", label: "Chat Reply" },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl studio-card px-3.5 py-3"
                  >
                    <div className="text-lg font-semibold tabular-nums text-emerald-300">
                      {m.val}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 mt-0.5">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Simulated Live Agent Terminal & Chat Card */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-white/15 bg-[#0d0d11] shadow-[0_30px_90px_rgba(0,0,0,0.8)] overflow-hidden">
                {/* Terminal Top Bar */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.08] bg-white/[0.02]">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="font-mono text-xs text-zinc-200">
                      agent://looh-hostels-meta-ads
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[10px] text-emerald-300">
                    Success · 6.514s
                  </span>
                </div>

                {/* Live Chat Simulation */}
                <div className="p-5 space-y-4">
                  {/* User prompt */}
                  <div className="flex justify-end">
                    <div className="px-4 py-2 rounded-2xl rounded-br-sm bg-white/[0.08] border border-white/10 text-xs text-zinc-100 font-medium">
                      Hello
                    </div>
                  </div>

                  {/* Agent Response */}
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div className="rounded-2xl rounded-tl-sm bg-white/[0.03] border border-white/[0.08] p-4 text-xs sm:text-sm text-zinc-300 leading-relaxed space-y-2.5 flex-1">
                      <p className="text-zinc-100 font-medium">
                        Hello! Main LOOH HOSTELS Meta Ads AI Manager hoon.
                      </p>
                      <p className="text-zinc-400 text-xs">
                        Main in kaamon mein aapki help kar sakta hoon:
                      </p>
                      <ul className="space-y-1.5 text-xs text-zinc-300">
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          Meta Ads report aur performance analysis
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          Market aur competitor research (Researcher Agent)
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          Campaign strategy &amp; AI ad creative generation
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          Human-approved live Meta campaign launch
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Execution Trace Bar */}
                  <div className="pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-zinc-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Database className="w-3.5 h-3.5 text-emerald-400" />
                      Simple Memory · Claude Model
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab(0);
                        setLightboxOpen(true);
                      }}
                      className="text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1 transition"
                    >
                      View Real Screenshot
                      <Maximize2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Multi-Agent Topology Explorer */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-b border-white/[0.06]">
        <div className="mb-10">
          <SectionLabel>Interactive Agent Topology</SectionLabel>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-100">
            Click any AI Agent node to inspect its role &amp; tools
          </h2>
        </div>

        {/* Visual Node Graph */}
        <div className="rounded-3xl border border-white/[0.08] bg-[#0c0c10] p-6 sm:p-8 space-y-6">
          {/* Top Trigger -> Main Agent -> Output Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 shrink-0">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-semibold text-zinc-100">
                  When Chat Message Received
                </div>
                <div className="font-mono text-[10px] text-zinc-500">n8n Chat Trigger</div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedAgentId("orchestrator")}
              className={`rounded-xl border p-4 flex items-center justify-between gap-3 text-left transition-all ${
                selectedAgentId === "orchestrator"
                  ? "border-emerald-400/70 bg-emerald-500/10 shadow-[0_0_30px_rgba(52,211,153,0.12)]"
                  : "border-white/10 bg-white/[0.03] hover:border-white/25"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300 shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-zinc-100">Main AI Agent</div>
                  <div className="font-mono text-[10px] text-emerald-300">
                    Claude · Simple Memory
                  </div>
                </div>
              </div>
              <span className="font-mono text-[10px] text-zinc-400">Active</span>
            </button>

            <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center text-zinc-300 shrink-0">
                <Terminal className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-semibold text-zinc-100">Chat1 · Send Message</div>
                <div className="font-mono text-[10px] text-zinc-500">Structured Output</div>
              </div>
            </div>
          </div>

          {/* Connector Line */}
          <div className="hidden md:flex justify-center">
            <div className="w-2/3 h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />
          </div>

          {/* 3 Sub-Agents Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {AGENT_NODES.slice(1).map((agent) => {
              const Icon = agent.icon;
              const isSelected = selectedAgentId === agent.id;
              return (
                <button
                  key={agent.id}
                  type="button"
                  onClick={() => setSelectedAgentId(agent.id)}
                  className={`rounded-2xl border p-5 text-left transition-all ${
                    isSelected
                      ? "border-emerald-400/70 bg-emerald-500/10 shadow-[0_0_28px_rgba(52,211,153,0.1)]"
                      : "border-white/[0.08] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-emerald-400">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      {agent.badge}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-zinc-100">{agent.name}</div>
                  <div className="text-xs text-zinc-400 mt-1">{agent.role}</div>
                </button>
              );
            })}
          </div>

          {/* Selected Agent Inspector Drawer */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#111115] p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400">
                <SelectedAgentIcon className="w-3.5 h-3.5" />
                {selectedAgent.badge} · {selectedAgent.model}
              </div>
              <h3 className="text-xl font-semibold text-zinc-100">
                {selectedAgent.name}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {selectedAgent.summary}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Connected Tools &amp; Capabilities
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedAgent.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] font-mono text-[11px] text-zinc-200"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sub-Workflow Pipelines (with node diagrams) */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-b border-white/[0.06]">
        <SectionLabel>Modular Sub-Workflows</SectionLabel>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-100 mb-10">
          Creative Generation &amp; Meta Upload Pipelines
        </h2>

        <div className="space-y-6">
          {SUB_PIPELINES.map((pipe) => (
            <SpotlightCard key={pipe.id} className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold text-zinc-100">{pipe.title}</h3>
                  <p className="text-xs font-mono text-zinc-400 mt-1">{pipe.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab(pipe.tabIndex);
                    setLightboxOpen(true);
                  }}
                  className="self-start sm:self-auto px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] text-xs font-mono text-zinc-200 inline-flex items-center gap-1.5 transition"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-emerald-400" />
                  Inspect n8n Canvas
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {pipe.steps.map((step, i) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={step.label}
                      className="relative rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 flex flex-col justify-between gap-3"
                    >
                      <div className="flex items-center justify-between">
                        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
                          <Icon className="w-4 h-4" />
                        </div>
                        {i < pipe.steps.length - 1 && (
                          <ArrowRight className="w-3.5 h-3.5 text-zinc-600 hidden lg:block" />
                        )}
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-zinc-100">
                          {step.label}
                        </div>
                        <div className="text-[11px] text-zinc-400 mt-0.5 leading-snug">
                          {step.detail}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* Human-in-the-Loop Safety Layer */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-b border-white/[0.06]">
        <SectionLabel>Safety Architecture</SectionLabel>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-100 mb-3">
          Human-in-the-Loop (HITL) Approval Gates
        </h2>
        <p className="text-sm text-zinc-400 mb-10 max-w-2xl">
          Autonomous agents never spend ad budget unapproved — every high-impact Meta Graph API
          write pauses on an interactive review node.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {HITL_GATES.map((gate) => (
            <SpotlightCard key={gate.node} className="p-6 space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 text-emerald-300">
                  Send &amp; Wait
                </span>
              </div>
              <div className="font-mono text-[11px] text-zinc-500">{gate.node}</div>
              <h3 className="text-base font-semibold text-zinc-100">{gate.action}</h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{gate.desc}</p>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* Interactive n8n Canvas Switcher */}
      <section id="canvas-viewer" className="max-w-6xl mx-auto px-6 py-20 border-b border-white/[0.06]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <SectionLabel>Live Workflow Canvases</SectionLabel>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-100">
              Inspect every n8n execution view
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CANVAS_TABS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(idx)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition ${
                  idx === activeTab
                    ? "bg-zinc-100 text-zinc-950 border-zinc-100"
                    : "bg-white/[0.03] text-zinc-400 border-white/[0.08] hover:text-zinc-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/15 bg-[#0d0d11] overflow-hidden shadow-2xl">
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.08] bg-white/[0.02]">
            <div className="flex items-center gap-2">
              <GitBranch className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-mono text-xs text-zinc-200">{currentTab.label}</span>
              <span className="font-mono text-[10px] text-zinc-500">· {currentTab.tag}</span>
            </div>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] text-xs font-mono text-zinc-300 hover:bg-white/[0.08] inline-flex items-center gap-1.5 transition"
            >
              <Maximize2 className="w-3 h-3 text-emerald-400" />
              Fullscreen
            </button>
          </div>

          <div
            className="relative aspect-[16/9] w-full bg-zinc-950 cursor-pointer"
            onClick={() => setLightboxOpen(true)}
          >
            <Image
              src={currentTab.src}
              alt={currentTab.label}
              fill
              sizes="(max-width: 1200px) 100vw, 1152px"
              className="object-contain"
              priority
            />
          </div>

          <div className="px-5 py-3.5 border-t border-white/[0.06] flex items-center justify-between gap-4 text-xs text-zinc-400">
            <span>{currentTab.caption}</span>
            <span className="font-mono text-[11px] text-zinc-500 shrink-0">
              {String(activeTab + 1).padStart(2, "0")} / {String(CANVAS_TABS.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </section>

      {/* Stack + CTA */}
      <section className="max-w-6xl mx-auto px-6 py-20 space-y-10">
        <SpotlightCard className="p-7">
          <SectionLabel>Automation Stack</SectionLabel>
          <div className="flex flex-wrap gap-2 mt-2">
            {[
              "n8n",
              "Anthropic Claude",
              "OpenAI Image API",
              "Meta Marketing Graph API",
              "Cloudinary",
              "Simple Memory",
              "Human-in-the-Loop",
              "HTTP REST Tools",
            ].map((tech) => (
              <span
                key={tech}
                className="px-3.5 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] font-mono text-xs text-zinc-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </SpotlightCard>

        <SpotlightCard className="p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-emerald-400 mb-2">
              Custom AI Systems
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-100">
              Want an autonomous AI Agent for your business?
            </h2>
            <p className="text-zinc-400 text-sm mt-2">
              From Meta Ads automation to multi-agent n8n pipelines with human review gates —
              let&apos;s build it.
            </p>
          </div>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-100 text-zinc-950 text-sm font-medium hover:bg-white transition shrink-0"
          >
            Request Live Walkthrough
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </SpotlightCard>
      </section>

      {/* Fullscreen Lightbox */}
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
              prevSlide();
            }}
            aria-label="Previous canvas"
            className="absolute left-4 sm:left-8 w-11 h-11 rounded-full border border-white/15 bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            className="relative w-[92vw] max-w-5xl aspect-[16/9] rounded-2xl overflow-hidden border border-white/15 bg-zinc-950 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={currentTab.src}
              alt={currentTab.label}
              fill
              sizes="92vw"
              className="object-contain"
            />
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-black/80 border border-white/10 font-mono text-xs text-zinc-200">
              {currentTab.label} · {String(activeTab + 1).padStart(2, "0")} /{" "}
              {String(CANVAS_TABS.length).padStart(2, "0")}
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              nextSlide();
            }}
            aria-label="Next canvas"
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
