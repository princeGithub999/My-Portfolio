import {
  ProjectDetailView,
  type ProjectDetailData,
} from "@/lib/fetures/project/components/project-detail-view";

const project: ProjectDetailData = {
  title: "LOOH Hostels Booking",
  subtitle: "App",
  tag: "Mobile App",
  longDesc:
    "Looh is a hostel booking application that helps students search and book hostels from home easily. It provides many useful features such as Spin & Refer and Earn, where users can earn rewards by referring others and making bookings. Users receive 500 Looh Coins when they download the app, and these coins can be used during hostel booking. 1 Looh Coin is equal to ₹1. The application also includes many other features designed to make the hostel booking experience easier and more rewarding for students.",
  year: "2025",
  role: "Flutter Developer",
  platform: "iOS & Android",
  liveUrl: "https://play.google.com/store/apps/details?id=com.loohhostels&hl=en",
  stats: [
    { label: "Downloads", value: "10K+", kind: "downloads" },
    { label: "Rating", value: "4.8★", kind: "rating" },
    { label: "Region", value: "India", kind: "region" },
    { label: "Uptime", value: "99.9%", kind: "uptime" },
  ],
  features: [
    {
      title: "Auth & Social Login",
      desc: "Mobile OTP, Google, and Apple authentication with persistent sessions.",
      longDesc:
        "Users can sign in seamlessly via mobile number verification, Google OAuth, or Apple ID. Tokens are securely persisted and auto-refreshed for instant re-entry without friction.",
      image: "/project-images/looh.png",
    },
    {
      title: "Online & Pay-at-Hostel Checkout",
      desc: "Flexible payment modes including ₹99 token, full payment discount, or Pay at Hostel.",
      longDesc:
        "Supports online payment gateways as well as Pay at Hostel options. Students can pay a ₹99 booking token, custom amounts, or full payment (unlocking an extra ₹250 instant discount) alongside Looh Coin redemptions.",
      image: "/project-images/looh.png",
    },
    {
      title: "Push Notifications",
      desc: "FCM-backed alerts for booking confirmations and rewards.",
      longDesc:
        "Firebase Cloud Messaging delivers real-time push alerts for booking confirmations, payment updates, referral earnings, and spin rewards with deep linking directly into the relevant screen.",
      image: "/project-images/looh.png",
    },
    {
      title: "WhatsApp Updates",
      desc: "Automated WhatsApp alerts during hostel booking and confirmation.",
      longDesc:
        "WhatsApp message integration delivers real-time booking updates, payment status, hostel check-in details, and confirmations directly to students for a transparent, reliable experience.",
      image: "/project-images/looh.png",
    },
    {
      title: "Emergency SOS System",
      desc: "One-tap safety alert sharing live location, audio, and photos.",
      longDesc:
        "Verified hostel residents can trigger the Looh SOS button in emergencies, automatically sharing student and hostel details, a 20-second voice recording, 3 live photos, and GPS coordinates with the hostel owner, parents, and the Looh team.",
      image: "/project-images/looh.png",
    },
    {
      title: "Spin & Referral Rewards",
      desc: "Daily spin wheel, 500 Looh Coins welcome bonus, and Captain multi-level referrals.",
      longDesc:
        "Students receive 500 Looh Coins on sign-up, can spin the wheel to win up to 500 more coins, and earn cash + coin rewards by referring friends or becoming a Looh Captain across a 3-tier referral structure.",
      image: "/project-images/looh.png",
    },
  ],
  tech: ["Flutter", "Dart", "Node.js", "Supabase", "Firebase"],
  screenshots: Array.from(
    { length: 42 },
    (_, idx) => `/project-images/looh-project/looh-${idx + 1}.jpeg`
  ),
  appFlow: [
    {
      step: "01",
      title: "Sign In & Sign Up",
      desc: "When users open the app, they first see an onboarding screen followed by mobile number login. After login, they can enter their name and referral code. Using LOOH500 gives 500 Looh Coins, and using a Captain code allows users to become a Looh Captain.",
    },
    {
      step: "02",
      title: "Profile",
      desc: "The Profile section includes many features such as Profile, Booking, Privacy, Send Feedback, Favorites, Help Center, Refer & Earn, and Looh Coin Wallet, allowing users to easily manage their account and app activities.",
    },
    {
      step: "03",
      title: "Hostels Booking",
      desc: "Users can search for hostels from anywhere in India, view hostel details, room availability, and facilities, and make bookings easily. They can also use Looh Coins to get discounts on bookings. The app provides payment options such as Pay at Hostel or Pay Online, with choices for custom payment, full payment, or ₹99 payment. If users choose full payment, they receive an additional ₹250 discount.",
    },
    {
      step: "04",
      title: "Emergency SOS",
      desc: "If a user is staying in a hostel through this application and the hostel owner has added the student as a resident in the Partner App, then in case of any emergency, the user can press the Looh SOS button. Once activated, the user's details, hostel details, a 20-second voice recording, 3 live photos, and current location are automatically shared with the hostel owner, the user's parents, and the Looh team.",
    },
    {
      step: "05",
      title: "Spin",
      desc: "Users can also earn rewards through the Spin feature and win up to 500 Looh Coins. A user can spin once at a time, and after scratching or referring a friend who downloads the app, they get another chance to spin again.",
    },
    {
      step: "06",
      title: "Refer & Earn",
      desc: "If a user refers the application to a friend and the friend downloads it, the referrer earns ₹5. If the referred user makes a hostel booking, the person who referred receives ₹200, while the user who made the booking receives ₹100 and 100 Looh Coins.",
    },
    {
      step: "07",
      title: "Captain",
      desc: "The Captain system works in a multi-level referral structure. To become a Captain, a user must first enter an existing Captain’s referral code. After becoming a Captain, if you refer User A and User A books a hostel, you earn ₹400 while User A does not receive any reward. If User A refers User B and User B makes a booking, User A earns ₹400 and you earn ₹200. Similarly, if User B refers User C and User C books a hostel, User B earns ₹400, User A earns ₹200, and you earn ₹100. This referral reward system continues for up to 3 levels only.",
    },
  ],
};

export default function ProjectDetailPage() {
  return <ProjectDetailView project={project} />;
}
