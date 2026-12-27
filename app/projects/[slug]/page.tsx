import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import LoohPartnerDetails from "@/lib/fetures/project/looh/partner-app";
import ProjectDetailPage from "@/lib/fetures/project/looh/looh";
import FocusVidyapeeth from "@/lib/fetures/project/looh/focus-vidyapeeth";
import CityCareDetails from "@/lib/fetures/project/looh/city-care";
import MetaAdsAgentDetails from "@/lib/fetures/project/looh/meta-ads-agent";

const projects = [
  {
    title: "LOOH — Hostels Booking App",
    slug: "looh",
    description:
      "Case study for LOOH, a Flutter hostel discovery and booking app with Looh Coins, Spin rewards, and Emergency SOS.",
  },
  {
    title: "LOOH Partners App",
    slug: "partner-app",
    description:
      "Case study for LOOH Partners App — real-time booking management, room inventory, and fee tracking for hostel owners.",
  },
  {
    title: "Focus Vidyapeeth Study App",
    slug: "focus-vidyapeeth",
    description:
      "Case study for Focus Vidyapeeth — an online learning and test prep platform for Class 10–12, JEE, and NEET students.",
  },
  {
    title: "K.P. Sinha Memorial Hospital — Web Platform",
    slug: "city-care",
    description:
      "Case study for K.P. Sinha Memorial Hospital — a Next.js healthcare platform with online appointment booking, doctor directory, facilities, and patient portal.",
  },
  {
    title: "Looh Hostels Meta Ads AI Agent",
    slug: "meta-ads-ai-agent",
    description:
      "Multi-agent n8n workflow automating Meta Ads research, strategy, AI creative generation, human-in-the-loop reviews, and Meta Graph API execution.",
  },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found — Prince Kumar",
    };
  }

  return {
    title: `${project.title} — Prince Kumar`,
    description: project.description,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug === "looh") {
    return <ProjectDetailPage />;
  }

  if (slug === "partner-app") {
    return <LoohPartnerDetails />;
  }

  if (slug === "focus-vidyapeeth") {
    return <FocusVidyapeeth />;
  }

  if (slug === "city-care") {
    return <CityCareDetails />;
  }

  if (slug === "meta-ads-ai-agent") {
    return <MetaAdsAgentDetails />;
  }

  return (
    <main className="min-h-screen bg-[#09090b] text-zinc-100 flex items-center justify-center px-6">
      <div className="max-w-md w-full rounded-2xl studio-card p-8 text-center space-y-4">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
          404 · Unavailable
        </p>
        <h1 className="text-2xl font-semibold tracking-tight">Project Not Found</h1>
        <p className="text-sm text-zinc-400">
          This project page does not exist or is restricted under NDA.
        </p>
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-100 text-zinc-950 text-sm font-medium hover:bg-white transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </Link>
      </div>
    </main>
  );
}
