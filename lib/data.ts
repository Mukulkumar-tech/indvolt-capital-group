import {
  BadgeCheck,
  Banknote,
  BarChart3,
  BriefcaseBusiness,
  Building2,
  Castle,
  CheckCircle2,
  CircleDollarSign,
  ClipboardCheck,
  Factory,
  FileCheck2,
  Handshake,
  Home,
  Landmark,
  Layers3,
  Leaf,
  LineChart,
  LocateFixed,
  LockKeyhole,
  MapPinned,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users2,
  Warehouse
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
};

export type Property = {
  title: string;
  category: string;
  image: string;
  location: string;
  price: string;
  roi: string;
  detail: string;
};

export type IconCard = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Properties", href: "#properties" },
  { label: "Process", href: "#process" },
  { label: "Insights", href: "#blog" },
  { label: "Contact", href: "#contact" }
];

export const heroStats = [
  { value: 500, suffix: "Cr+", label: "Assets Managed", prefix: "₹" },
  { value: 150, suffix: "+", label: "Premium Projects" },
  { value: 1000, suffix: "+", label: "Investors" }
];

export const timeline = [
  {
    year: "2017",
    title: "Capital Discipline",
    body: "IndVolt was formed to bring institutional rigor to private real estate allocation."
  },
  {
    year: "2020",
    title: "Premium Mandates",
    body: "Expanded into curated residential, commercial, and land acquisition strategies."
  },
  {
    year: "2023",
    title: "Investor Platform",
    body: "Introduced a transparent advisory model with ongoing portfolio intelligence."
  },
  {
    year: "2026",
    title: "Future Cities",
    body: "Focused on smart urban corridors, rental yield assets, and luxury living ecosystems."
  }
];

export const properties: Property[] = [
  {
    title: "Altura One",
    category: "Commercial",
    image: "/images/property-1.jpg",
    location: "BKC, Mumbai",
    price: "₹42.5Cr",
    roi: "14.8%",
    detail: "Grade-A office tower with blue-chip tenant potential."
  },
  {
    title: "The Meridian",
    category: "Residential",
    image: "/images/property-2.jpg",
    location: "Golf Course Road, Gurgaon",
    price: "₹18.9Cr",
    roi: "11.2%",
    detail: "High-floor branded residences in a constrained luxury corridor."
  },
  {
    title: "Aurum Villas",
    category: "Luxury Villas",
    image: "/images/property-3.jpg",
    location: "Alibaug Coast",
    price: "₹24.2Cr",
    roi: "16.4%",
    detail: "Private villa enclave designed for appreciation and seasonal rental yield."
  },
  {
    title: "Capital Greens",
    category: "Land Investment",
    image: "/images/property-4.jpg",
    location: "Yamuna Expressway",
    price: "₹9.6Cr",
    roi: "18.7%",
    detail: "Strategic parcel near emerging logistics and aviation infrastructure."
  },
  {
    title: "Skyline Offices",
    category: "Rental Assets",
    image: "/images/property-5.jpg",
    location: "HITEC City, Hyderabad",
    price: "₹31.8Cr",
    roi: "13.6%",
    detail: "Stabilized commercial asset with recurring rental cash-flow visibility."
  },
  {
    title: "Harbor Residences",
    category: "Smart Cities",
    image: "/images/property-6.jpg",
    location: "Gift City, Gujarat",
    price: "₹15.4Cr",
    roi: "15.1%",
    detail: "Future-ready mixed-use address with institutional demand tailwinds."
  }
];

export const categories: IconCard[] = [
  { title: "Commercial", description: "Grade-A offices, retail, and mixed-use assets in growth corridors.", icon: Building2 },
  { title: "Residential", description: "Premium apartments with high absorption and resale depth.", icon: Home },
  { title: "Luxury Villas", description: "Private retreats built for scarcity, lifestyle, and rental premiums.", icon: Castle },
  { title: "Land Investment", description: "Strategic parcels near infrastructure and urban expansion zones.", icon: MapPinned },
  { title: "Rental Assets", description: "Income-oriented portfolios with recurring yield visibility.", icon: Warehouse },
  { title: "Smart Cities", description: "Future-ready assets aligned with new commercial and civic ecosystems.", icon: LocateFixed }
];

export const reasons: IconCard[] = [
  { title: "Verified Properties", description: "Every opportunity is screened across ownership, market depth, and exit logic.", icon: BadgeCheck },
  { title: "Trusted Advisors", description: "Specialists guide allocation, negotiation, structuring, and lifecycle decisions.", icon: Handshake },
  { title: "Legal Compliance", description: "Documentation, title review, and regulatory checks are handled with discipline.", icon: FileCheck2 },
  { title: "High ROI", description: "Strategies are shaped around risk-adjusted appreciation and cash-flow potential.", icon: TrendingUp },
  { title: "Transparent Process", description: "Investors get clear reporting, assumptions, fees, and decision checkpoints.", icon: ClipboardCheck },
  { title: "Secure Investment", description: "Capital protection sits at the center of every recommendation.", icon: LockKeyhole }
];

export const stats = [
  { value: 500, prefix: "₹", suffix: "Cr+", label: "Assets Managed" },
  { value: 12, suffix: "+", label: "Cities Covered" },
  { value: 150, suffix: "+", label: "Premium Projects" },
  { value: 1000, suffix: "+", label: "Investor Network" }
];

export const processSteps = [
  { title: "Consultation", icon: Users2, body: "Understand goals, horizon, liquidity needs, and preferred exposure." },
  { title: "Property Selection", icon: Layers3, body: "Shortlist opportunities using market intelligence and investor fit." },
  { title: "Due Diligence", icon: ShieldCheck, body: "Review title, approvals, valuation, developer quality, and exit pathways." },
  { title: "Investment", icon: CircleDollarSign, body: "Structure the acquisition with clean documentation and guided execution." },
  { title: "Portfolio Management", icon: BarChart3, body: "Track performance, tenancy, upgrades, tax events, and reporting." },
  { title: "Profit", icon: Banknote, body: "Plan exits, refinancing, or income strategies as the asset matures." }
];

export const testimonials = [
  {
    name: "Dev Malhotra",
    role: "Family Office Principal",
    image: "/images/portrait-4.png",
    quote: "IndVolt gave our real estate allocation the discipline we expect from public markets. The diligence notes and exit scenarios were exceptional."
  },
  {
    name: "Priya Menon",
    role: "Technology Founder",
    image: "/images/portrait-5.png",
    quote: "The team helped me compare luxury residential and commercial yield assets without any pressure. Their transparency changed the experience."
  },
  {
    name: "Rohan Iyer",
    role: "NRI Investor",
    image: "/images/portrait-6.png",
    quote: "From title review to portfolio updates, everything felt premium, precise, and deeply accountable."
  }
];

export const leadership = [
  {
    name: "Arjun Mehta",
    role: "Managing Partner",
    image: "/images/portrait-1.png",
    bio: "Leads acquisition strategy, institutional relationships, and long-horizon capital deployment."
  },
  {
    name: "Nisha Rao",
    role: "Chief Investment Officer",
    image: "/images/portrait-2.png",
    bio: "Builds portfolio theses across commercial, luxury residential, and future-city assets."
  },
  {
    name: "Kabir Shah",
    role: "Head of Advisory",
    image: "/images/portrait-3.png",
    bio: "Guides investor mandates from consultation through diligence, execution, and reporting."
  }
];

export const blogPosts = [
  {
    title: "How Premium Corridors Preserve Capital",
    category: "Market Intelligence",
    image: "/images/blog-1.jpg",
    excerpt: "A concise framework for identifying scarcity, demand durability, and exit depth."
  },
  {
    title: "The New Luxury Yield Thesis",
    category: "Investment Strategy",
    image: "/images/blog-2.jpg",
    excerpt: "Why lifestyle-led assets can perform when selected with institutional discipline."
  },
  {
    title: "Smart Cities And Real Asset Growth",
    category: "Future Cities",
    image: "/images/blog-3.jpg",
    excerpt: "Infrastructure, policy, and corporate migration signals investors should watch."
  }
];

export const faqs = [
  {
    question: "What kind of investors does IndVolt work with?",
    answer: "We work with HNIs, family offices, founders, NRIs, and long-term investors who want curated exposure to premium Indian real estate."
  },
  {
    question: "How are properties verified?",
    answer: "Each opportunity is reviewed for ownership history, title clarity, approvals, developer credibility, market comparables, and exit feasibility."
  },
  {
    question: "Can IndVolt manage the portfolio after purchase?",
    answer: "Yes. We support rental strategy, performance reporting, asset upkeep, refinancing analysis, and exit planning."
  },
  {
    question: "Do you offer both income and appreciation strategies?",
    answer: "Yes. Mandates can focus on rental yield, capital appreciation, land banking, or a blended portfolio."
  },
  {
    question: "Is there a minimum investment ticket?",
    answer: "Minimum ticket sizes vary by asset class and structure. The consultation process defines the right opportunities for each mandate."
  }
];

export const partnerLogos = [
  "Institutional Realty",
  "UrbanCore",
  "Estate Ledger",
  "PrimeVault",
  "MetroGrid",
  "CivicStone"
];

export const footerLinks = [
  { title: "Company", links: ["About", "Leadership", "Careers", "Press"] },
  { title: "Investments", links: ["Commercial", "Residential", "Luxury Villas", "Smart Cities"] },
  { title: "Resources", links: ["Insights", "FAQ", "Investor Guide", "Market Reports"] }
];

export const valueIcons = [Landmark, BriefcaseBusiness, Leaf, Factory, Sparkles, LineChart, Star, CheckCircle2];
