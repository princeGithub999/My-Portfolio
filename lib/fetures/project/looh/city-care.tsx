import {
  ProjectDetailView,
  type ProjectDetailData,
} from "@/lib/fetures/project/components/project-detail-view";

const project: ProjectDetailData = {
  title: "K.P. Sinha Memorial Hospital",
  subtitle: "Web Platform",
  tag: "Web Application",
  longDesc:
    "Full-stack healthcare web platform for K.P. Sinha Memorial Hospital in Patna — built with Next.js and deployed on Vercel. Designed to unify online appointment scheduling, specialist doctor profiles, patient portal access, insurance guidance, diagnostic facilities, and 24/7 emergency access in one fast, accessible experience.",
  year: "2026",
  role: "Full-Stack Web Developer",
  platform: "Web (Next.js · Vercel)",
  liveUrl: "https://city-care-kohl.vercel.app/",
  liveLabel: "Live Website",
  previewMode: "web",
  stats: [
    { label: "Specialists", value: "50+", kind: "rating" },
    { label: "Departments", value: "6", kind: "downloads" },
    { label: "Emergency", value: "24×7", kind: "uptime" },
    { label: "Location", value: "Patna, IN", kind: "region" },
  ],
  features: [
    {
      title: "Online Appointment Booking",
      desc: "Department & time-slot scheduling with instant phone and email confirmation.",
      longDesc:
        "Patients can select a specialist department, pick a preferred consultation slot, and submit appointment requests online via dedicated /appointment and /appointments workflows with 24×7 emergency call fallbacks.",
      image: "/project-images/city-care/doctors.png",
    },
    {
      title: "Specialist Doctor Directory",
      desc: "Filterable doctor roster with individual profile routes and Cloudinary media.",
      longDesc:
        "Features dedicated doctor profile routes (/doctors/[slug]) displaying qualifications, years of experience, department specializations (such as Orthopedics and Polytrauma), and optimized Cloudinary portraits.",
      image: "/project-images/city-care/hospital.png",
    },
    {
      title: "Facilities & Diagnostic Showcase",
      desc: "Modular operating theaters, single-bed ICU rooms, and 4-hour diagnostic lab.",
      longDesc:
        "Dedicated sections and /facilities pages highlight 6 modular laminar-airflow operating theaters, round-the-clock single-bed ICU monitoring, and rapid diagnostic lab reporting (routine results under 4 hours, urgent tests in 1 hour).",
      image: "/project-images/city-care/ot.jpg",
    },
    {
      title: "Patient Portal, Insurance & Maps",
      desc: "Self-service portal, insurance info, health blog, WhatsApp, and Google Maps.",
      longDesc:
        "Includes /portal, /insurance, /faqs, and /blog routes alongside integrated WhatsApp support, YouTube health tips, and an embedded interactive Google Map with one-tap directions to Bhootnath Rd, Patna.",
      image: "/project-images/city-care/hospital.png",
    },
  ],
  tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Cloudinary", "Vercel"],
  screenshots: [
    "/project-images/city-care/hospital.png",
    "/project-images/city-care/doctors.png",
    "/project-images/city-care/ot.jpg",
    "/project-images/city-care/logo.png",
  ],
  appFlow: [
    {
      step: "01",
      title: "Hero & 24×7 Emergency Access",
      desc: "Visitors land on a clear healthcare hero highlighting 6 specialist departments, 50+ experienced doctors, immediate Book Appointment actions, and one-tap 24×7 emergency calling.",
    },
    {
      step: "02",
      title: "Departments & Services Discovery",
      desc: "Patients explore integrated clinical departments (/service) and hospital facilities (/facilities) including modular operating theaters, ICU care, and rapid diagnostic lab services.",
    },
    {
      step: "03",
      title: "Doctor Profiles & Credentials",
      desc: "Through /doctors and dynamic /doctors/[slug] routes, patients review senior consultants, specialties, years of experience, and book directly.",
    },
    {
      step: "04",
      title: "Appointment Scheduling",
      desc: "Dedicated /appointment and /appointments views let patients pick a department and preferred time slot, confirmed via phone or email.",
    },
    {
      step: "05",
      title: "Patient Portal, Insurance & Directions",
      desc: "Patients access /portal, /insurance, /faqs, health tips (/blog), WhatsApp chat, and embedded Google Maps directions to the Patna campus.",
    },
  ],
};

export default function CityCareDetails() {
  return <ProjectDetailView project={project} />;
}
