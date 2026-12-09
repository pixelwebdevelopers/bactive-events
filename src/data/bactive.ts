export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  headline: string;
  summary: string;
  description: string;
  deliverables: string[];
  roles: string[];
  image: string;
  alt: string;
}

export interface EventPhoto {
  id: string;
  src: string;
  title: string;
  category: "Traffic & Route" | "Event Staffing" | "VIP Valet" | "Crowd & Venue";
  location: string;
  caption: string;
}

export const COMPANY = {
  name: "B Active Event Management",
  shortName: "B Active",
  tagline: "Organizing Unforgettable Experiences with Passion and Precision.",
  motto: "Hire Character, Train Skill",
  leadershipQuote:
    "Success is not the destination, but the journey we embrace. Persistence and vision chart the path, regardless of the venture. Leadership is about giving people a platform to spread their ideas at the workplace.",
  md: {
    name: "Muhammad Saeed",
    role: "Managing Director (M.D.)",
    bio: "Directs end-to-end event planning and field execution — coordinating budgeting, scheduling, municipal and venue logistics, crew deployment, and guest hospitality across the UAE.",
    email: "info@bactiveevents.com",
    phone: "+971563393107",
    phoneDisplay: "+971 56 339 3107",
  },
  contact: {
    phone: "+971503700317",
    phoneDisplay: "+971 50 370 0317",
    whatsappNumber: "971503700317",
    email: "info@bactiveevents.com",
    address: "M-39, Musaffah, Abu Dhabi, United Arab Emirates",
    city: "Abu Dhabi, UAE",
    website: "https://bactiveevents.com",
  },
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "traffic-management",
    slug: "traffic-management",
    title: "Traffic Management",
    headline: "Precision Traffic Marshal Control",
    summary:
      "Certified traffic marshals engineered to keep high-volume venue approaches, VIP lanes, and public corridors flowing without bottlenecks.",
    description:
      "From stadium-scale arrivals to multi-day exhibitions in Abu Dhabi, our traffic management units choreograph vehicle ingress, egress, drop-off zones, and emergency lane clearance with calm authority.",
    deliverables: [
      "Trained & uniformed traffic marshals",
      "Peak-hour ingress & egress lane control",
      "VIP & protocol convoy separation",
      "Emergency access corridor enforcement",
    ],
    roles: ["Traffic Marshals", "Lane Supervisors", "Drop-Off Coordinators"],
    image: "/images/events/IMG_8345.JPG.webp",
    alt: "B Active traffic marshal overseeing night VIP vehicle arrival in Abu Dhabi",
  },
  {
    id: "event-management",
    slug: "event-management",
    title: "Event Management",
    headline: "Full-Spectrum Event Operations & Staffing",
    summary:
      "Skillful ushers, crowd managers, buggy drivers, and floor coordinators who make complex spaces run seamlessly.",
    description:
      "We bridge strategic planning and on-ground execution. Whether managing a cultural festival, corporate summit, or national exhibition, our crews represent your brand with discipline, warmth, and situational awareness.",
    deliverables: [
      "Accreditation, check-in & guest ushering",
      "Crowd flow & queue architecture",
      "Licensed buggy drivers & guest shuttles",
      "On-site shift leads & radio command",
    ],
    roles: ["Ushers", "Crowd Management", "Buggy Drivers", "Floor Leads"],
    image: "/images/events/IMG_6581.JPG.webp",
    alt: "B Active event staff managing guest registration inside a cultural venue",
  },
  {
    id: "route-management",
    slug: "route-management",
    title: "Route Management",
    headline: "Skilled Marshals for Smooth Diversion",
    summary:
      "Dedicated route controllers for road closures, athletic courses, VIP motorcades, and multi-gate venue diversions.",
    description:
      "Complex road diversions require clear signage interpretation, rapid radio communication, and disciplined perimeter control. Our route specialists keep motorists, pedestrians, and event convoys separated and safe.",
    deliverables: [
      "Perimeter & diversion point staffing",
      "Multi-junction radio coordination",
      "Signage & bollard deployment support",
      "Shuttle & fleet corridor management",
    ],
    roles: ["Route Controllers", "Diversion Marshals", "Perimeter Leads"],
    image: "/images/events/IMG_3219.JPG.webp",
    alt: "Five B Active route marshals positioned along an illuminated palm-lined avenue at night",
  },
  {
    id: "vip-valets",
    slug: "vip-valets",
    title: "VIP Valets",
    headline: "Exceptional Arrival & Valet Hospitality",
    summary:
      "Highly skilled valet teams delivering white-glove vehicle reception, organized staging, and rapid retrieval.",
    description:
      "First and last impressions happen at the curb. Our valet specialists handle luxury fleets, protocol guests, and high-throughput hotel or gala arrivals with disciplined key control and discreet professionalism.",
    deliverables: [
      "Protocol & luxury vehicle handling",
      "Digital/ticketed key & bay tracking",
      "Dedicated VIP arrival lane management",
      "Rapid departure staging at event close",
    ],
    roles: ["VIP Valet Drivers", "Curbside Captains", "Key & Bay Controllers"],
    image: "/images/events/94A84D99-C1C0-4619-87DF-A98971816EDB.JPG.webp",
    alt: "B Active VIP valet specialist managing luxury arrival operations",
  },
  {
    id: "party-planning",
    slug: "party-planning",
    title: "Party Planning",
    headline: "Day or Night Curated Entertainment",
    summary:
      "In-house artists, entertainers, and atmospheric production tailored for private celebrations, galas, and brand activations.",
    description:
      "Beyond logistics, B Active brings energy to the floor. From corporate after-parties to private milestone celebrations, we pair in-house entertainers and artists with our signature operational precision.",
    deliverables: [
      "In-house artists & live entertainers",
      "Day-to-night event pacing & scheduling",
      "Guest hospitality & VIP zone hosting",
      "End-to-end vendor & stage coordination",
    ],
    roles: ["Entertainers", "Artists in House", "Hospitality Hosts"],
    image: "/images/events/IMG_2778.JPG.webp",
    alt: "B Active crew assembled in front of illuminated festival lanterns at night",
  },
];

export const SPECIALIST_ROLES = [
  "Traffic Marshals",
  "Ushers",
  "Buggy Drivers",
  "Route Controllers",
  "Crowd Management",
  "VIP Valets",
  "Entertainers",
  "Floor Supervisors",
];

export const EVENT_GALLERY: EventPhoto[] = [
  {
    id: "ev-01",
    src: "/images/events/IMG_2778.JPG.webp",
    title: "Festival Night Operations Crew",
    category: "Crowd & Venue",
    location: "Abu Dhabi, UAE",
    caption: "Full night-shift deployment at an illuminated cultural festival entrance.",
  },
  {
    id: "ev-02",
    src: "/images/events/IMG_8345.JPG.webp",
    title: "Night VIP Curbside & Traffic Control",
    category: "Traffic & Route",
    location: "Abu Dhabi Corniche District",
    caption: "Active vehicle drop-off coordination and pedestrian separation under city lights.",
  },
  {
    id: "ev-03",
    src: "/images/events/IMG_7192.JPG.webp",
    title: "GCC Exhibition For Training & Education",
    category: "Event Staffing",
    location: "Manarat Al Saadiyat, Abu Dhabi",
    caption: "On-site marshals and hospitality team stationed at the main exhibition plaza.",
  },
  {
    id: "ev-04",
    src: "/images/events/IMG_6581.JPG.webp",
    title: "Exhibition Accreditation Desk",
    category: "Event Staffing",
    location: "Abu Dhabi",
    caption: "Female ushering and registration unit managing high-volume guest check-in.",
  },
  {
    id: "ev-05",
    src: "/images/events/IMG_3219.JPG.webp",
    title: "Avenue Route & Perimeter Line",
    category: "Traffic & Route",
    location: "Abu Dhabi",
    caption: "Five-marshal night formation overseeing route diversion and fleet flow.",
  },
  {
    id: "ev-06",
    src: "/images/events/IMG_5679.JPG.webp",
    title: "Evening Venue Deployment",
    category: "Crowd & Venue",
    location: "Abu Dhabi",
    caption: "Coordinated field team briefing prior to doors opening.",
  },
  {
    id: "ev-07",
    src: "/images/events/IMG_5845.JPG.webp",
    title: "VIP & Hospitality Corridor",
    category: "VIP Valet",
    location: "UAE",
    caption: "Dedicated guest arrival and parking staging supervision.",
  },
  {
    id: "ev-08",
    src: "/images/events/IMG_7441.JPG.webp",
    title: "Exhibition Floor Support",
    category: "Event Staffing",
    location: "Abu Dhabi",
    caption: "Wayfinding and crowd flow management across indoor halls.",
  },
  {
    id: "ev-09",
    src: "/images/events/IMG_8261.JPG.webp",
    title: "VIP Arrival & Valet Staging",
    category: "VIP Valet",
    location: "Abu Dhabi",
    caption: "Evening arrival lane and valet dispatch operations.",
  },
  {
    id: "ev-10",
    src: "/images/events/IMG_7640.JPG.webp",
    title: "Outdoor Plaza Crowd Control",
    category: "Crowd & Venue",
    location: "Abu Dhabi",
    caption: "Perimeter stewardship during peak public attendance.",
  },
  {
    id: "ev-11",
    src: "/images/events/IMG_7998.JPG.webp",
    title: "Route & Shuttle Coordination",
    category: "Traffic & Route",
    location: "UAE",
    caption: "Dedicated marshal post maintaining clear shuttle and buggy access.",
  },
  {
    id: "ev-12",
    src: "/images/events/IMG_6243.JPG.webp",
    title: "Main Entrance Ushering Team",
    category: "Event Staffing",
    location: "Abu Dhabi",
    caption: "Uniformed staff welcoming guests and managing entry lanes.",
  },
  {
    id: "ev-13",
    src: "/images/events/IMG_6250.JPG.webp",
    title: "Venue Gate Operations",
    category: "Crowd & Venue",
    location: "Abu Dhabi",
    caption: "Gate marshals ensuring smooth guest screening and directional guidance.",
  },
  {
    id: "ev-14",
    src: "/images/events/IMG_5667.JPG.webp",
    title: "Pre-Event Crew Readiness",
    category: "Event Staffing",
    location: "Abu Dhabi",
    caption: "On-site team alignment and shift deployment.",
  },
  {
    id: "ev-15",
    src: "/images/events/IMG_8102.JPG.webp",
    title: "Night Traffic Diversion Post",
    category: "Traffic & Route",
    location: "Abu Dhabi",
    caption: "High-visibility night operations ensuring safe motorist diversion.",
  },
  {
    id: "ev-16",
    src: "/images/events/IMG_6927.JPG.webp",
    title: "Guest Hospitality & Check-In",
    category: "Event Staffing",
    location: "UAE",
    caption: "Attentive floor staff supporting conference and exhibition attendees.",
  },
];

export const PROCESS_PHASES = [
  {
    phase: "01",
    title: "Site & Route Assessment",
    detail:
      "We map vehicle approaches, pedestrian pinch points, VIP drop-off zones, and emergency corridors before a single cone or barrier is placed.",
  },
  {
    phase: "02",
    title: "Character-First Crew Selection",
    detail:
      "Guided by 'Hire Character, Train Skill', we assign vetted marshals, ushers, buggy drivers, and valet captains matched to your event's tone.",
  },
  {
    phase: "03",
    title: "Briefed Field Deployment",
    detail:
      "Every shift opens with a clear operational brief, radio channel assignment, and contingency protocol led by an on-site supervisor.",
  },
  {
    phase: "04",
    title: "Live Execution & Egress Control",
    detail:
      "From first VIP arrival to final vehicle clearance, our command keeps traffic, crowds, and hospitality moving in lockstep.",
  },
];

export const FAQS = [
  {
    question: "Where does B Active Event Management operate?",
    answer:
      "Our headquarters is in M-39, Musaffah, Abu Dhabi, UAE, and we deploy traffic marshals, event staff, route controllers, and VIP valet teams across Abu Dhabi and the wider Emirates.",
  },
  {
    question: "What specialist roles can we book for a single event?",
    answer:
      "You can book an integrated crew or specific specialists: Traffic Marshals, Ushers, Buggy Drivers, Route Controllers, Crowd Management teams, VIP Valets, and in-house Entertainers.",
  },
  {
    question: "How far in advance should we request crew deployment?",
    answer:
      "For large exhibitions, festivals, or multi-junction route diversions, we recommend booking 2–4 weeks ahead for site mapping. For urgent staffing or private VIP valet needs, contact us directly on +971 50 370 0317.",
  },
  {
    question: "Do you handle both daytime exhibitions and late-night events?",
    answer:
      "Yes. Our crews run full day-and-night shifts, equipped with high-visibility gear, illuminated marshaling wands, and radio coordination for evening galas, festivals, and late-night egress.",
  },
];
