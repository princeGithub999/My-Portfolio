import {
  ProjectDetailView,
  type ProjectDetailData,
} from "@/lib/fetures/project/components/project-detail-view";

const project: ProjectDetailData = {
  title: "LOOH Hostels Partner",
  subtitle: "App",
  tag: "Mobile App",
  longDesc:
    "The Looh Hostel Partner App helps hostel owners and managers manage their hostel operations easily from one platform. All bookings made through the Looh Hostel Booking App are instantly shown in the Partner App in real time. Hostel partners can manage bookings, room availability, customer details, check-ins/check-outs, and overall hostel operations. The app also includes a subscription system for accessing premium features and better business management.",
  year: "2025",
  role: "Flutter Developer",
  platform: "iOS & Android",
  liveUrl: "https://play.google.com/store/apps/details?id=com.looh.hostelpartnerapp&hl=en_IN",
  stats: [
    { label: "Downloads", value: "10K+", kind: "downloads" },
    { label: "Rating", value: "4.8★", kind: "rating" },
    { label: "Region", value: "India", kind: "region" },
    { label: "Uptime", value: "99.9%", kind: "uptime" },
  ],
  features: [
    {
      title: "Partner Onboarding & KYC",
      desc: "Structured property listing with gallery, amenities, and verification.",
      longDesc:
        "Hostel owners can sign up, submit owner identity details, upload hostel thumbnails and gallery photos, configure amenities and categories, and launch their verified hostel listing directly from mobile.",
      image: "/project-images/looh-partner/looh-partner-icon.png",
    },
    {
      title: "Tiered Subscriptions",
      desc: "Basic, Silver, Gold, and Diamond plans with promo code discounts.",
      longDesc:
        "Supports four commission tiers — Basic (free, 30%), Silver (25%), Gold (20%), and Diamond (15%) — complete with GST billing and promo code discount support.",
      image: "/project-images/looh-partner/looh-partner-icon.png",
    },
    {
      title: "Real-Time Booking Sync",
      desc: "Instant booking alerts, pending balances, and check-in tracking.",
      longDesc:
        "Every booking made in the consumer LOOH app syncs immediately into the Partner App with payment mode (online vs pay-at-hostel), balance due, and check-in status.",
      image: "/project-images/looh-partner/looh-partner-icon.png",
    },
    {
      title: "Room & Occupancy Control",
      desc: "Add, update, or remove rooms with live vacant/booked tracking.",
      longDesc:
        "Hostel managers can dynamically update room inventory, monitor booked vs vacant beds in real time, and maintain accurate capacity without spreadsheets.",
      image: "/project-images/looh-partner/looh-partner-icon.png",
    },
    {
      title: "Fee & Payout Ledger",
      desc: "Track student monthly fees, pending dues, and direct bank payouts.",
      longDesc:
        "Gives hostel owners a clear financial overview of total collected fees, pending student dues by month, expected collections, and linked bank accounts for online booking settlements.",
      image: "/project-images/looh-partner/looh-partner-icon.png",
    },
  ],
  tech: ["Flutter", "Dart", "Node.js", "Supabase", "Firebase"],
  screenshots: Array.from(
    { length: 81 },
    (_, idx) => `/project-images/looh-partner/looh-p-${idx + 1}.jpeg`
  ),
  appFlow: [
    {
      step: "01",
      title: "Sign In & Sign Up",
      desc: "First, hostel partners will sign up on the application. After successful registration, they will be able to list their hostel by adding complete hostel details such as the owner’s profile image, hostel thumbnail image, overall hostel gallery images, hostel name, address, available facilities, and hostel category. This process helps hostel owners create and manage their hostel profile efficiently within the application.",
    },
    {
      step: "02",
      title: "Subscriptions",
      desc: "After completing the hostel listing process, hostel partners can choose from four subscription plans: Basic, Silver, Gold, and Diamond. The Basic plan is free with a 30% booking commission, while Silver (₹5,000 + GST) offers a 25% commission, Gold (₹10,000 + GST) offers a 20% commission, and Diamond (₹20,000 + GST) offers a 15% commission on each booking. Partners can also apply promo codes to get discounts on subscription plans.",
    },
    {
      step: "03",
      title: "Booking Management",
      desc: "Whenever a user makes a hostel booking through the application, hostel partners can easily track and manage the complete booking details in real time. Partners can check the booking status, payment information, pending balance amount, check-in date, and booking confirmation details. They can also view whether the user has completed the payment online or selected the pay-at-hostel option. This feature helps hostel owners efficiently manage reservations, payments, and customer check-ins from a single platform.",
    },
    {
      step: "04",
      title: "Hostel Management",
      desc: "Hostel partners can efficiently manage their hostel operations directly from the application. They can add new rooms, update room details, or remove rooms whenever required. The system also allows partners to monitor room availability in real time, including the number of booked rooms and vacant rooms in the hostel. Through the application, hostel owners can easily track occupancy status, manage hostel capacity, and maintain smooth hostel operations from a single platform.",
    },
    {
      step: "05",
      title: "Fee Management",
      desc: "Hostel partners can manage and track student fees, including total received fees, pending payments, and expected collections. They can also view individual student fee details such as paid months, pending months, and remaining balances.",
    },
    {
      step: "06",
      title: "Profile",
      desc: "Hostel partners can edit and update their personal profile details as well as complete hostel information directly from the application.",
    },
    {
      step: "07",
      title: "Account",
      desc: "Hostel partners can add and manage their bank account details to receive payments directly when users make online bookings through the application.",
    },
  ],
};

export default function LoohPartnerDetails() {
  return <ProjectDetailView project={project} />;
}
