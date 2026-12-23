import {
  ProjectDetailView,
  type ProjectDetailData,
} from "@/lib/fetures/project/components/project-detail-view";

const project: ProjectDetailData = {
  title: "Focus Vidyapeeth Study",
  subtitle: "App",
  tag: "Mobile App",
  longDesc:
    "Focus Vidyapeeth is an online learning app for 10th, 11th, and 12th students that provides live classes and online study batches.",
  year: "2025",
  role: "Flutter Developer",
  platform: "iOS & Android",
  liveUrl: "https://play.google.com/store/apps/details?id=com.smartstudy.learn",
  stats: [
    { label: "Downloads", value: "10K+", kind: "downloads" },
    { label: "Rating", value: "4.8★", kind: "rating" },
    { label: "Region", value: "India", kind: "region" },
    { label: "Uptime", value: "99.9%", kind: "uptime" },
  ],
  features: [
    {
      title: "Mobile OTP & Class Onboarding",
      desc: "Fast mobile verification with personalized target exam and class setup.",
      longDesc:
        "Students sign up via mobile number verification and select their class and exam track (Class 10, 11, 12, JEE, or NEET) to immediately surface relevant study batches.",
      image: "/project-images/focus-vidyapeeth/focus-vidyapeeth-icon3.jpeg",
    },
    {
      title: "Structured Video Lectures",
      desc: "Subject-wise and chapter-wise recorded classes for anytime study.",
      longDesc:
        "Organized chapter-wise recorded video lectures allow students to learn at their own pace, revisit difficult concepts, and track completed lessons seamlessly.",
      image: "/project-images/focus-vidyapeeth/focus-vidyapeeth-icon3.jpeg",
    },
    {
      title: "Online Tests & Mock Exams",
      desc: "Chapter tests, full-length mock exams, and instant analytics.",
      longDesc:
        "Students can attempt chapter-wise quizzes, previous year question papers, and full-length mock exams with instant scoring, rankings, and accuracy insights.",
      image: "/project-images/focus-vidyapeeth/focus-vidyapeeth-icon3.jpeg",
    },
    {
      title: "PDF Notes & Revision Library",
      desc: "Downloadable notes, assignments, and formula sheets.",
      longDesc:
        "Centralized access to curated PDF notes, revision sheets, and assignments tailored to board exams, JEE, and NEET preparation.",
      image: "/project-images/focus-vidyapeeth/focus-vidyapeeth-icon3.jpeg",
    },
  ],
  tech: ["Flutter", "Dart", "Node.js", "Supabase", "Firebase"],
  screenshots: Array.from(
    { length: 22 },
    (_, idx) => `/project-images/focus-vidyapeeth/focus-${idx + 1}.jpeg`
  ),
  appFlow: [
    {
      step: "01",
      title: "Sign In & Sign Up",
      desc: "Students can sign up and log in using their mobile number. After verification, they can create their profile by entering their name, class, and exam preference such as Class 10, Class 11, Class 12, JEE, or NEET.",
    },
    {
      step: "02",
      title: "Student Profile",
      desc: "The Profile section allows students to manage their personal information, enrolled courses, learning progress, performance reports, bookmarks, notifications, and account settings.",
    },
    {
      step: "03",
      title: "Courses & Learning",
      desc: "Students can access a wide range of courses for Class 10, Class 11, Class 12, JEE, and NEET preparation. Each course includes recorded video lectures, chapter-wise content, and structured learning materials.",
    },
    {
      step: "04",
      title: "Recorded Video Classes",
      desc: "Students can watch high-quality recorded video lectures anytime and anywhere. Videos are organized subject-wise and chapter-wise, making learning flexible and convenient.",
    },
    {
      step: "05",
      title: "Online Tests",
      desc: "Students can take chapter-wise tests, subject-wise tests, mock tests, and full-length exams. Instant results and detailed performance analysis help students understand their strengths and weaknesses.",
    },
    {
      step: "06",
      title: "Practice Tests & Quizzes",
      desc: "The app provides daily quizzes, practice questions, previous year papers, and exam-oriented assessments to help students improve their accuracy and speed.",
    },
    {
      step: "07",
      title: "Progress Tracking",
      desc: "Students can track their learning progress, completed lessons, test scores, rankings, and performance analytics through an interactive dashboard.",
    },
    {
      step: "08",
      title: "Study Materials",
      desc: "Students get access to notes, PDFs, assignments, revision materials, formula sheets, and important exam resources designed specifically for Class 10, 11, 12, JEE, and NEET preparation.",
    },
  ],
};

export default function FocusVidyapeeth() {
  return <ProjectDetailView project={project} />;
}
