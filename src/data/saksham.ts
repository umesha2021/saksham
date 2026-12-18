export type ProgramCategory =
  | "education"
  | "healthcare"
  | "sports-culture"
  | "community";

export interface SakshamProgram {
  slug: string;
  title: string;
  subtitle: string;
  category: ProgramCategory;
  categoryLabel: string;
  accentColor: "saffron" | "emerald" | "sky";
  summary: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  slideTag: string;
}

export interface FutureProgramItem {
  number: string;
  title: string;
  description: string;
  location: string;
  focus: string;
}

export const ORGANIZATION = {
  shortName: "SAKSHAM",
  fullName: "Samadrushti, Kshamata Vikas and Anusandhan Mandal (SAKSHAM)",
  tagline: "National Organization Dedicated to the Empowerment of Specially Abled People",
  motto: "Every Soul is Potentially Divine",
  sanskritMotto: "अहर्निशं दिव्याङ्गान् सेवामहे",
  sanskritMottoMeaning: "Day and night we serve Divyangs",
  region: "Karnataka Dakshin Pranth · Bengaluru & Mysuru",
  logos: {
    karnataka: "/images/saksham/logo-karnataka.png",
    national: "/images/saksham/logo-national.png",
  },
  award: {
    title: "Best NGO of 2022",
    awardedTo: "SAKSHAM KARNATAKA",
    conferredBy: "Government of Karnataka",
    occasion: "World Disabled Day",
    date: "December 3, 2022",
    location: "Amrutha Shishu Nivasa Complex, Basavanagudi, Bengaluru District",
    certificateImage: "/images/saksham/best-ngo-2022.png",
  },
};

export const IMPACT_STATS = [
  {
    value: "5 Lakh+",
    label: "People Screened",
    detail: "Conducted under the Nethra Kumbha eye-screening initiative",
  },
  {
    value: "3 Lakh+",
    label: "Spectacles Distributed",
    detail: "Free vision correction delivered across mass eye drives",
  },
  {
    value: "2",
    label: "World Records",
    detail: "Guinness & Limca World Records achieved in Nethra Kumbha",
  },
  {
    value: "25+",
    label: "Pranth Volunteers Deputed",
    detail: "Dedicated volunteers from SAKSHAM Karnataka Dakshin Pranth",
  },
];

export const PROGRAM_CATEGORIES: { id: "all" | ProgramCategory; label: string }[] = [
  { id: "all", label: "All Programs" },
  { id: "education", label: "Education" },
  { id: "healthcare", label: "Healthcare & Care" },
  { id: "sports-culture", label: "Sports & Culture" },
  { id: "community", label: "Community & Support" },
];

export const PROGRAMS: SakshamProgram[] = [
  {
    slug: "vidya-saksham",
    title: "Vidya SAKSHAM",
    subtitle: "Higher Education Scholarships & Financial Assistance",
    category: "education",
    categoryLabel: "Education",
    accentColor: "saffron",
    summary:
      "Provides financial assistance to Divyang students pursuing higher education after SSLC/PUC so economic barriers never interrupt academic growth.",
    highlights: [
      "Financial assistance for Divyang students after SSLC and PUC",
      "Support for college tuition fees and essential academic expenses",
      "Sustained guidance to ensure continuation of higher education and prevent dropouts",
    ],
    image: "/images/saksham/vidya-saksham.png",
    imageAlt: "Vidya SAKSHAM scholarship and financial assistance distribution ceremony with Divyang students",
    slideTag: "Higher Education",
  },
  {
    slug: "jnana-saksham",
    title: "Jnana SAKSHAM",
    subtitle: "Educational Support for School Children",
    category: "education",
    categoryLabel: "Education",
    accentColor: "sky",
    summary:
      "Equips specially abled school children with inclusive learning tools, Braille resources, and digital assistive devices for confident classroom participation.",
    highlights: [
      "Distribution of school kits and foundational learning materials",
      "Braille books for visually impaired students",
      "Audio learning tools for accessible revision and study",
      "Tablets and laptops for digital inclusion",
      "Specialized assistive learning devices tailored to student needs",
    ],
    image: "/images/saksham/jnana-saksham.png",
    imageAlt: "Jnana SAKSHAM distribution of school kits and educational materials in Mysuru",
    slideTag: "School Education",
  },
  {
    slug: "jeeva-project",
    title: "JEEVA Project",
    subtitle: "Medical & Financial Support for Thalassemia and Hemophilia Divyangs",
    category: "healthcare",
    categoryLabel: "Healthcare & Care",
    accentColor: "emerald",
    summary:
      "Delivers sustained medical coordination, blood donation camps, and financial relief for individuals living with Thalassemia and Hemophilia.",
    highlights: [
      "Dedicated medical assistance for Thalassemia and Hemophilia Divyangs",
      "Blood support coordination and regular blood donation drives",
      "Financial aid for ongoing treatment and care",
      "Regular health monitoring support for beneficiaries and families",
    ],
    image: "/images/saksham/jeeva-project.png",
    imageAlt: "JEEVA Project blood donation and medical support camp organized by SAKSHAM",
    slideTag: "Medical Relief",
  },
  {
    slug: "aids-and-appliances",
    title: "Aids & Appliances Support",
    subtitle: "Mobility, Sensory & Smart Assistive Devices",
    category: "healthcare",
    categoryLabel: "Healthcare & Care",
    accentColor: "saffron",
    summary:
      "Empowers everyday independence and mobility by providing quality assistive devices and smart technologies directly to Divyang beneficiaries.",
    highlights: [
      "Wheelchairs for enhanced personal mobility",
      "Hearing aids for individuals with hearing impairment",
      "Calipers and artificial limbs for physical rehabilitation",
      "Smart assistive technologies for modern accessibility",
    ],
    image: "/images/saksham/aids-appliances.png",
    imageAlt: "Aids and Appliances Support wheelchair distribution program for Divyang beneficiaries",
    slideTag: "Assistive Devices",
  },
  {
    slug: "chethana",
    title: "CHETHANA",
    subtitle: "Mental & Physical Care for Mentally Challenged Individuals",
    category: "healthcare",
    categoryLabel: "Healthcare & Care",
    accentColor: "emerald",
    summary:
      "A compassionate care, therapy, and rehabilitation initiative dedicated to the holistic growth and emotional well-being of mentally challenged individuals and their caregivers.",
    highlights: [
      "Structured therapy support tailored to individual developmental needs",
      "Counseling for individuals and families",
      "Practical caregiver guidance and empowerment",
      "Comprehensive rehabilitation programs",
      "Emotional well-being and joyful learning initiatives",
    ],
    image: "/images/saksham/chethana.png",
    imageAlt: "CHETHANA classroom session supporting mentally challenged children",
    slideTag: "Holistic Care",
  },
  {
    slug: "krida-saksham",
    title: "Krida SAKSHAM",
    subtitle: "Sports Promotion & Para-Athletics for Divyangs",
    category: "sports-culture",
    categoryLabel: "Sports & Culture",
    accentColor: "saffron",
    summary:
      "Builds confidence, teamwork, and competitive excellence through structured para-sports training, district & state competitions, and inclusive chess tournaments.",
    highlights: [
      "Structured para-sports training programs",
      "District and state-level sports competitions",
      "Statewide chess tournaments for Divyang players",
      "Inclusive athletic events encouraging broad participation",
    ],
    image: "/images/saksham/krida-saksham.png",
    imageAlt: "Krida SAKSHAM chess tournament with Divyang participants in orange SAKSHAM jerseys",
    slideTag: "Para-Sports",
  },
  {
    slug: "kala-saksham",
    title: "Kala SAKSHAM",
    subtitle: "Cultural Empowerment & Artistic Expression",
    category: "sports-culture",
    categoryLabel: "Sports & Culture",
    accentColor: "sky",
    summary:
      "Celebrates and nurtures the creative talents of Divyang individuals across music, dance, literature, and vibrant cultural festivals.",
    highlights: [
      "Inclusive cultural festivals and Pranth Adhiveshana showcases",
      "Music and dance programs celebrating Divyang artists",
      "Literary events fostering creative expression",
      "Dedicated talent recognition platforms",
    ],
    image: "/images/saksham/kala-saksham.png",
    imageAlt: "Kala SAKSHAM cultural empowerment stage performance at Karnataka Dakshin Pranth Adhiveshana",
    slideTag: "Arts & Culture",
  },
  {
    slug: "seva-champions",
    title: "Seva Champions",
    subtitle: "Youth Leadership, Service & Disability Awareness",
    category: "community",
    categoryLabel: "Community & Support",
    accentColor: "emerald",
    summary:
      "Mobilizes youth volunteers and community leaders to build an empathetic, barrier-free society through grassroots service and public awareness campaigns.",
    highlights: [
      "Youth volunteerism across campuses and local communities",
      "Social leadership development rooted in Seva",
      "Grassroots community service initiatives",
      "Public disability awareness programs & eye donation drives",
    ],
    image: "/images/saksham/seva-champions.png",
    imageAlt: "Seva Champions volunteers and Divyang participants leading a disability awareness rally",
    slideTag: "Volunteer Movement",
  },
  {
    slug: "divyanga-seva-kendra",
    title: "Divyanga Seva Kendra",
    subtitle: "Integrated One-Stop Service Center for Divyangs",
    category: "community",
    categoryLabel: "Community & Support",
    accentColor: "sky",
    summary:
      "An integrated one-stop support center guiding Divyang citizens and their families through government schemes, certification, counseling, and rehabilitation.",
    highlights: [
      "Government scheme facilitation and documentation guidance",
      "Disability certification (UDID) assistance",
      "One-on-one counseling and family guidance",
      "Coordinated rehabilitation support",
      "CSR-supported community welfare services",
    ],
    image: "/images/saksham/divyanga-seva-kendra.png",
    imageAlt: "Divyanga Seva Kendra One Stop Support Services emblem",
    slideTag: "One-Stop Center",
  },
  {
    slug: "drishti-initiative",
    title: "Drishti Initiative & Nethra Kumbha",
    subtitle: "Eye Care Campaigns & World Record Screening Drives",
    category: "healthcare",
    categoryLabel: "Healthcare & Care",
    accentColor: "saffron",
    summary:
      "SAKSHAM's flagship vision-care movement combining rural screening camps, Bengaluru mass eye check-ups, eye donation awareness, and the world-record Nethra Kumbha project.",
    highlights: [
      "Nethra Kumbha: Guinness & Limca World Record eye screening across two Kumbha Melas",
      "5 lakh people screened and 3 lakh spectacles distributed",
      "Bengaluru mass eye check-up drives (Netra Jatra) with subsidized & free spectacles",
      "Rural eye screening camps reaching underserved districts",
      "Eye donation awareness campaigns (CAMBA — Cornea Andhatv Mukt Bharat Abhiyan)",
    ],
    image: "/images/saksham/drishti-campaign.png",
    imageAlt: "SAKSHAM Drishti Initiative Netra Jatra free eye testing and spectacle distribution camp",
    slideTag: "Drishti Mission",
  },
];

export const NETHRA_KUMBHA = {
  title: 'The "NETHRA KUMBHA" Project',
  subtitle: "Breaking World Records in Vision Care",
  emblem: "/images/saksham/nethra-kumbha.jpg",
  campaignImage: "/images/saksham/drishti-campaign.png",
  highlights: [
    {
      heading: "Global Recognition",
      body: "Nethra Kumbha by SAKSHAM achieved Guinness and Limca World Records for conducting massive eye-screening during two Kumbha Melas.",
    },
    {
      heading: "Healthcare Impact",
      body: "5 lakh people screened and 3 lakh spectacles distributed under the initiative.",
    },
    {
      heading: "Volunteer Contribution",
      body: "SAKSHAM Karnataka Dakshin Pranth supported the event by deputing 25 dedicated volunteers.",
    },
  ],
  drishtiDrives: [
    "Nethra Kumbha (World Record Eye Screening Initiative)",
    "Bengaluru Mass Eye Check-up Drives",
    "Rural Eye Screening Camps",
    "Eye Donation Awareness Campaigns",
  ],
};

export const FUTURE_PROGRAMS: FutureProgramItem[] = [
  {
    number: "01",
    title: "Bengaluru Eye Bank & National Expansion",
    description:
      "Establish a dedicated Eye Bank starting in Bengaluru, followed by expansion to other major cities to eliminate corneal blindness.",
    location: "Bengaluru -> Major Cities",
    focus: "Vision Care",
  },
  {
    number: "02",
    title: "Digital Audio & E-Book Library",
    description:
      "Launch a comprehensive Digital Audio and E-Book Library in Bengaluru to provide seamless access to academic and literary resources.",
    location: "Bengaluru",
    focus: "Accessible Learning",
  },
  {
    number: "03",
    title: "District Sports & Recreation Centers",
    description:
      "Develop dedicated Sports & Recreation Centers across all district headquarters to nurture para-athletes and community fitness.",
    location: "All District Headquarters",
    focus: "Para-Sports",
  },
  {
    number: "04",
    title: "Divyanga Seva Kendra & Skill Development Centers",
    description:
      "Set up integrated Divyanga Seva Kendras paired with Computers and Communication skill development centers across all district headquarters.",
    location: "All District Headquarters",
    focus: "Livelihood & Skills",
  },
  {
    number: "05",
    title: "Agro-Based Small Scale Production Units",
    description:
      "Empower Divyang individuals to launch and run sustainable agro-based small scale production units across different districts.",
    location: "Multiple Districts",
    focus: "Self-Reliance",
  },
  {
    number: "06",
    title: "Sri Gaana Yogi Pandit Puttaraja Gawai Theme Park",
    description:
      "Build a dedicated, barrier-free Theme Park for Divyangs in Bengaluru in the name of Sri. Gaana Yogi Pandit Puttaraja Gawai on SAKSHAM's own premises.",
    location: "Bengaluru (Own Premises)",
    focus: "Inclusive Landmark",
  },
];
