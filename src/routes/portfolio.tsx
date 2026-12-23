import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  ArrowUpRight,
  Sparkles,
  ChevronLeft,
  AlertCircle,
  CheckCircle,
  Globe,
  Instagram,
  Facebook,
  MapPin,
  Briefcase,
  Calendar,
  Play,
  TrendingUp,
  Wallet,
  Timer,
  Target,
  MessageSquare,
  FileText,
  Lightbulb,
  Users,
  Trophy,
  Code2,
  Palette,
  Search,
  Building2,
  LineChart,
  LayoutGrid,
  X
} from "lucide-react";
import workHero from "@/assets/work-hero.png";
import samvadcare from "@/assets/samvadd-care.jpeg";
import act from "@/assets/act.png";
import kaya from "@/assets/kaya.png";
import dapatel from "@/assets/DA-patel.jpeg";
import sapatel from "@/assets/SA-patel.jpeg";
import pateltraders from "@/assets/Patel-traders.jpeg";
import astrorudrax from "@/assets/astrorudrax.jpeg";
import school from "@/assets/school.jpeg";
import fitbee from "@/assets/fitbee.jpeg";
import kiddos from "@/assets/kiddos.jpeg";
import jims from "@/assets/jims.png";
import aht from "@/assets/aht.png";
import bharat from "@/assets/bharat.jpg";
import blaze from "@/assets/blaze.jpg";
import deepOneCover from "@/assets/Deep images/Deep one crm cover page.jpg";
import deepOneHero from "@/assets/Deep images/hero.jpg";
import deepOneHero1 from "@/assets/Deep images/hero-1.jpg";
import deepOneHero2 from "@/assets/Deep images/hero-2.jpg";
import deepOneAdmin from "@/assets/Deep images/Admin Pannel.jpg";
import invoiceFlowCover from "@/assets/Invoice Flow crm/Invoice Flow crm cover page.jpg";
import invoiceFlowHero from "@/assets/Invoice Flow crm/hero image.jpg";
import invoiceFlowReports from "@/assets/Invoice Flow crm/Reports & Analytics.jpg";
import invoiceFlowReview from "@/assets/Invoice Flow crm/Review Quotation.jpg";
import invoiceFlowAccess from "@/assets/Invoice Flow crm/Role Based Access.jpg";
import invoiceFlowTax from "@/assets/Invoice Flow crm/tax invoice.jpg";
import invoiceFlowVendor from "@/assets/Invoice Flow crm/vendor management.jpg";
import { FadeIn, FadeInStagger } from "@/components/ui/fade-in";

const getSampleConfig = (type: string, title: string) => {
  const t = type.toLowerCase();

  if (t.includes("factory") || t.includes("payroll") || t.includes("review") || t.includes("control")) {
    return {
      title: type,
      icon: CheckCircle,
      features: ["Automated Calculations", "Role-Based Access", "Audit Control", "Fast Data Entry"],
      tag: "Operations & Control",
      tagIcon: CheckCircle,
      color: "emerald",
      iconBg: "bg-emerald-100 text-emerald-700",
      tagBg: "bg-emerald-50 text-emerald-700 border-emerald-100",
      cardBorder: "border-emerald-100 hover:border-emerald-200"
    };
  }

  if (t.includes("costing") || t.includes("billing") || t.includes("ingestion") || t.includes("extraction")) {
    return {
      title: type,
      icon: Sparkles,
      features: ["Smart Automation", "GST & Tax Ready", "Accurate Records", "Document Sharing"],
      tag: "Automation & Billing",
      tagIcon: Sparkles,
      color: "indigo",
      iconBg: "bg-indigo-100 text-indigo-700",
      tagBg: "bg-indigo-50 text-indigo-700 border-indigo-100",
      cardBorder: "border-indigo-100 hover:border-indigo-200"
    };
  }

  if (t.includes("b2b") || t.includes("portal") || t.includes("reporting")) {
    return {
      title: type,
      icon: LayoutGrid,
      features: ["Live Sync", "Role-Based Views", "Instant Reporting", "Scalable Architecture"],
      tag: "Portal & Reporting",
      tagIcon: LayoutGrid,
      color: "purple",
      iconBg: "bg-purple-100 text-purple-700",
      tagBg: "bg-purple-50 text-purple-700 border-purple-100",
      cardBorder: "border-purple-100 hover:border-purple-200"
    };
  }

  if (t.includes("website") || t.includes("web") || t.includes("development")) {
    return {
      title: "Website Development",
      icon: Code2,
      features: ["Responsive Design", "Fast Loading", "SEO Optimized", "Contact Integration"],
      tag: "Web Development",
      tagIcon: Globe,
      color: "purple",
      iconBg: "bg-purple-100 text-purple-700",
      tagBg: "bg-purple-50 text-purple-700 border-purple-100",
      cardBorder: "border-purple-100 hover:border-purple-200"
    };
  }

  if (t.includes("social media")) {
    return {
      title: "Social Media",
      icon: Instagram,
      features: ["Educational Content", "Branded Visuals", "Profile Optimisation", "Ongoing Support"],
      tag: "Social Media",
      tagIcon: Instagram,
      color: "blue",
      iconBg: "bg-blue-100 text-blue-700",
      tagBg: "bg-blue-50 text-blue-700 border-blue-100",
      cardBorder: "border-blue-100 hover:border-blue-200"
    };
  }

  if (t.includes("meta") || t.includes("facebook") || t.includes("instagram") || t.includes("ad") || t.includes("marketing")) {
    return {
      title: "Meta Ads Campaign",
      icon: Target,
      features: ["Audience Targeting", "Lead Generation", "Creative Ad Design", "Performance Tracking"],
      tag: "Digital Marketing",
      tagIcon: TrendingUp,
      color: "orange",
      iconBg: "bg-orange-100 text-orange-700",
      tagBg: "bg-orange-50 text-orange-700 border-orange-100",
      cardBorder: "border-orange-100 hover:border-orange-200"
    };
  }

  if (t.includes("google business") || t.includes("gbp") || t.includes("profile") || t.includes("local")) {
    return {
      title: "Google Business Profile",
      icon: Building2,
      features: ["Profile Optimization", "Review Strategy", "Local SEO Setup", "Business Visibility"],
      tag: "Local SEO",
      tagIcon: MapPin,
      color: "emerald",
      iconBg: "bg-emerald-100 text-emerald-700",
      tagBg: "bg-emerald-50 text-emerald-700 border-emerald-100",
      cardBorder: "border-emerald-100 hover:border-emerald-200"
    };
  }

  if (t.includes("branding") || t.includes("identity") || t.includes("logo")) {
    return {
      title: "Branding & Identity",
      icon: Palette,
      features: ["Brand Strategy", "Color Palette", "Logo Design", "Visual Consistency"],
      tag: "Branding",
      tagIcon: Sparkles,
      color: "blue",
      iconBg: "bg-blue-100 text-blue-700",
      tagBg: "bg-blue-50 text-blue-700 border-blue-100",
      cardBorder: "border-blue-100 hover:border-blue-200"
    };
  }

  if (t.includes("analytics") || t.includes("tracking") || t.includes("report")) {
    return {
      title: "Analytics & Tracking",
      icon: LineChart,
      features: ["Google Analytics", "Conversion Tracking", "Event Tracking", "Performance Reports"],
      tag: "Analytics",
      tagIcon: TrendingUp,
      color: "indigo",
      iconBg: "bg-indigo-100 text-indigo-700",
      tagBg: "bg-indigo-50 text-indigo-700 border-indigo-100",
      cardBorder: "border-indigo-100 hover:border-indigo-200"
    };
  }

  if (t.includes("seo") || t.includes("search")) {
    return {
      title: "SEO Optimization",
      icon: Search,
      features: ["On-page SEO", "Keyword Optimization", "Technical SEO", "Content Optimization"],
      tag: "SEO Services",
      tagIcon: Search,
      color: "cyan",
      iconBg: "bg-cyan-100 text-cyan-700",
      tagBg: "bg-cyan-50 text-cyan-700 border-cyan-100",
      cardBorder: "border-cyan-100 hover:border-cyan-200"
    };
  }

  return {
    title: type,
    icon: Sparkles,
    features: ["Tailored Strategy", "Quality Execution", "Result-Oriented", "Ongoing Support"],
    tag: type,
    tagIcon: CheckCircle,
    color: "purple",
    iconBg: "bg-purple-100 text-purple-700",
    tagBg: "bg-purple-50 text-purple-700 border-purple-100",
    cardBorder: "border-purple-100 hover:border-purple-200"
  };
};

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — KDN Creative Solutions" },
      { name: "description", content: "Selected work from KDN Creative Solutions — websites, brands, and marketing campaigns for ambitious businesses." },
      { property: "og:title", content: "Portfolio — KDN Creative Solutions" },
      { property: "og:description", content: "Selected work — websites, brands, and campaigns." },
      { property: "og:url", content: "/portfolio" },
    ],
    links: [{ rel: "canonical", href: "/portfolio" }],
  }),
  component: Portfolio,
});

const rawItems = [
  {
    id: "deep-one",
    img: deepOneCover,
    title: "Deep One: Apparel Manufacturing ERP & B2B Wholesale Portal",
    category: "CRM or ERP Development",
    cat: "Apparel Manufacturing & Wholesale · India",
    location: "India",
    industry: "Apparel Manufacturing & Wholesale",
    duration: "Custom ERP + B2B Ordering Portal",
    description: "From the karigar's piece count to the buyer's showroom order, we built one connected system that runs payroll, costing, GST billing and wholesale ordering for a garment manufacturer.",
    services: [
      "Piece-Rate Payroll",
      "GST Invoicing (CGST, SGST, IGST)",
      "Live Inventory Sync",
      "WhatsApp Document Sharing",
      "Garment Costing Books",
      "B2B Wholesale Portal",
      "Automated Delivery Challans",
      "Google Drive Backups"
    ],
    challenge: "Garment manufacturing runs on fine detail: every stitched piece is counted, every karigar is paid by output, and every fabric purchase affects the cost of the final garment. Deep One was managing this across registers, spreadsheets and calls, which slowed month-end payroll, made costing inconsistent and left billing for two firms prone to mistakes. On the sales side, showroom buyers placed orders by phone or message, so stock availability was unclear and every order had to be re-entered by hand.",
    whatWeDid: "KDN Creative Solutions built DEEP ONE ERP and the ESHOP B2B Portal as one connected product so information is entered once and flows everywhere. Factory payroll for in-house karigars and external jobbers is calculated from piece-rate work on twice-monthly cycles; separate General and Libas costing books track raw material inwards to finished garments; multi-firm GST invoicing serves Deep Creation and Abaj Creation; and buyers log in with a buyer code to order against live stock with automatic ERP challan generation and Google Drive backups.",
    resultsText: "Payroll and earnings calculations are automated at every salary cycle, costing is consistent across both books, and multi-firm GST invoices and delivery challans are generated with fewer errors. Showroom buyers see live stock and order directly without manual re-entry, backed by role-based PIN access and automated Google Drive backups.",
    metrics: [
      { val: "2-in-1", label: "ERP & B2B Wholesale Portal", icon: Building2 },
      { val: "Piece-Rate", label: "Karigar & Jobber Payroll", icon: Users },
      { val: "Multi-Firm", label: "CGST, SGST & IGST Billing", icon: FileText },
      { val: "Live Sync", label: "Atomic Stock & Drive Backups", icon: TrendingUp }
    ],
    samples: [
      {
        type: "Factory & Payroll",
        title: "Piece-rate labour payroll for in-house karigars and external jobbers with twice-monthly salary cycles, role-based PIN access, and keyboard-first entry.",
        features: ["Piece-Rate Payroll", "Twice-Monthly Cycles", "Role-Based PIN Access", "Keyboard-First Entry"],
        tag: "FACTORY & PAYROLL"
      },
      {
        type: "Production, Costing & Billing",
        title: "Raw material inwards, multi-book garment costing (General & Libas) with voice-assisted entry, multi-firm GST invoicing, and WhatsApp PDF sharing.",
        features: ["General & Libas Costing", "Voice-Assisted Entry", "Multi-Firm GST Billing", "WhatsApp PDF & Excel"],
        tag: "COSTING & BILLING"
      },
      {
        type: "B2B Wholesale Ordering",
        title: "Showroom buyer-code login with segmented catalogues and pricing, real-time atomic stock deduction, and automatic ERP delivery challans.",
        features: ["Buyer-Code Login", "Segmented Pricing", "Atomic Stock Sync", "Auto Delivery Challans"],
        tag: "B2B PORTAL"
      }
    ],
    galleryCaption: "One system for the factory floor, the accounts desk and the showroom.",
    gallery: [
      {
        src: deepOneHero,
        title: "ERP Operations & Payroll Dashboard",
        alt: "Deep One ERP piece-rate payroll dashboard for apparel manufacturing"
      },
      {
        src: deepOneHero1,
        title: "Garment Costing & Production View",
        alt: "Garment costing screen in custom ERP software"
      },
      {
        src: deepOneHero2,
        title: "GST Invoicing & Delivery Challan",
        alt: "GST tax invoice and delivery challan generated by Deep One ERP"
      },
      {
        src: deepOneAdmin,
        title: "ESHOP B2B Portal & Admin Panel",
        alt: "ESHOP B2B wholesale portal catalogue with buyer-code login"
      },
      {
        src: deepOneCover,
        title: "Connected ERP & Wholesale Overview",
        alt: "Real-time inventory and low-stock alerts in wholesale ordering portal"
      }
    ],
    strategySteps: [
      { title: "Raw Material Arrives", desc: "Inwards are logged against the supplier and feed directly into garment costing." },
      { title: "Production Is Recorded", desc: "Piece-rate work is entered per karigar or jobber and earnings are calculated automatically." },
      { title: "Garments Are Costed", desc: "Costing is saved in the General or Libas book and reused through smart suggestions from past entries." },
      { title: "Buyers Order Online", desc: "Showroom buyers log in with their buyer code, see segmented pricing, and order from live stock." },
      { title: "Stock Updates Instantly", desc: "Atomic stock deduction prevents two buyers from claiming the same last pieces." },
      { title: "ERP Creates the Challan & Invoice", desc: "Each order becomes a delivery challan automatically, then a GST tax invoice for Deep Creation or Abaj Creation." },
      { title: "Shared & Backed Up", desc: "PDF and Excel documents go out over WhatsApp and system data is archived automatically to Google Drive." }
    ],
    tools: [
      "Python",
      "Flask",
      "Waitress",
      "Node.js",
      "Express.js",
      "SQLite (WAL)",
      "better-sqlite3",
      "HTML5 / CSS3 / JS",
      "ReportLab",
      "OpenPyXL",
      "Pillow & Multer",
      "whatsapp-web.js",
      "Google Drive API"
    ],
    testimonial: {
      quote: "Working with KDN Creative Solutions has been a great experience. They understood our apparel manufacturing operations and developed a complete ERP system along with a B2B wholesale ordering portal. From labour management and garment costing to GST invoicing and inventory tracking, everything is now organised in one connected platform. The solution has made our daily operations much more streamlined and efficient. Highly appreciate their technical expertise and dedication.",
      author: "Deep One Team",
      role: "Apparel Manufacturing & Wholesale Client"
    },
    links: {
      website: "",
      instagram: "",
      facebook: ""
    },
    cta: {
      label: "Discuss Your ERP Project",
      href: "/contact"
    },
    seo: {
      title: "Apparel ERP & B2B Portal Development | KDN Creative",
      description: "See how KDN built Deep One, a custom apparel ERP with piece-rate payroll, GST invoicing and a B2B wholesale ordering portal."
    }
  },
  {
    id: "invoice-flow-crm",
    img: invoiceFlowCover,
    title: "Invoice Flow CRM: AI Invoice Processing for Construction Businesses",
    category: "CRM or ERP Development",
    cat: "Construction & Accounts Payable · Australia",
    location: "Australia",
    industry: "Construction & Accounts Payable",
    duration: "Custom AI CRM",
    description: "Supplier invoices arrive in busy inboxes and get lost. We built an AI-powered platform that collects them from Gmail, reads them with Google Gemini, matches them to job sites and keeps accounts payable organised.",
    services: [
      "Gmail Invoice Automation",
      "Gemini AI Data Extraction",
      "ABN & GST Capture",
      "Site-Wise Reporting",
      "Human-in-the-Loop Review",
      "SHA-256 Duplicate Detection",
      "12 Construction Trades",
      "Role-Based Access Control"
    ],
    challenge: "Construction businesses deal with a constant stream of supplier invoices and quotations across many trades, projects and email accounts. Documents arrive as PDF attachments or online links, details are typed in by hand, and invoices are hard to connect to the right site—causing delays, duplicate entries, missed payment follow-ups and poor visibility of costs per job.",
    whatWeDid: "We designed Invoice Flow CRM with a human-in-the-loop workflow: background BullMQ workers sync connected Gmail mailboxes via Google OAuth 2.0, download PDFs and online invoice links, Google Gemini extracts supplier details, amounts, Australian ABN and GST, and the system matches each document to a construction job site and trade while flagging SHA-256 duplicates before staff approve it in the review queue.",
    resultsText: "Invoice and quotation entry is automated, reducing manual data handling while matching documents to job sites for clear cost visibility per project. SHA-256 duplicate detection and the review queue prevent costly payment errors, while centralised records and CSV exports speed up bookkeeping.",
    metrics: [
      { val: "OAuth 2.0", label: "Multi-Gmail Automation", icon: MessageSquare },
      { val: "Gemini AI", label: "ABN, GST & Line Extraction", icon: Sparkles },
      { val: "12 Trades", label: "Site & Vendor Matching", icon: Building2 },
      { val: "SHA-256", label: "Duplicate & Audit Control", icon: CheckCircle }
    ],
    samples: [
      {
        type: "Email & Document Ingestion",
        title: "Multi-Gmail account integration via Google OAuth 2.0 with automatic attachment ingestion, online invoice link PDF fetching, and AI-assisted manual uploads.",
        features: ["Multi-Gmail OAuth 2.0", "Auto Attachment Sync", "Online Link PDF Fetch", "AI Manual PDF Upload"],
        tag: "INGESTION"
      },
      {
        type: "AI Extraction & Matching",
        title: "Google Gemini financial extraction capturing Australian ABN and GST, intelligent construction job site matching, and SHA-256 duplicate detection.",
        features: ["Gemini AI Extraction", "ABN & GST Capture", "Job Site Matching", "SHA-256 Duplicate Check"],
        tag: "AI EXTRACTION"
      },
      {
        type: "Review, Control & Reporting",
        title: "Human-in-the-loop review queue, tax invoice & quotation hub, payment status tracking, executive analytics, and site-wise CSV financial reports.",
        features: ["Human Review Queue", "12 Construction Trades", "Site-Wise CSV Reports", "Role-Based Access"],
        tag: "REPORTING & CONTROL"
      }
    ],
    galleryCaption: "From inbox clutter to a clear view of every dollar spent per job.",
    gallery: [
      {
        src: invoiceFlowHero,
        title: "Executive Analytics Dashboard",
        alt: "Invoice Flow CRM executive analytics dashboard for construction invoices"
      },
      {
        src: invoiceFlowReview,
        title: "AI Document Review Queue",
        alt: "AI document review queue in accounts payable automation software"
      },
      {
        src: invoiceFlowTax,
        title: "Tax Invoice & Quotation Hub",
        alt: "Centralised tax invoice and quotation management hub"
      },
      {
        src: invoiceFlowReports,
        title: "Site-Wise Financial Reports",
        alt: "Site-wise financial report with CSV export for construction jobs"
      },
      {
        src: invoiceFlowVendor,
        title: "Vendor & Trade Management",
        alt: "Vendor and trade categorisation across 12 construction trades"
      },
      {
        src: invoiceFlowAccess,
        title: "Role-Based Access & Mailbox Control",
        alt: "Multi-Gmail mailbox integration settings in Invoice Flow CRM"
      }
    ],
    strategySteps: [
      { title: "Connect Mailboxes", desc: "Admins link multiple Gmail accounts securely through Google OAuth 2.0 with AES-encrypted token storage." },
      { title: "Background Sync", desc: "Redis and BullMQ workers fetch new emails, PDF attachments, and online invoice links automatically." },
      { title: "AI Extraction", desc: "Google Gemini reads each document and extracts supplier details, totals, Australian ABN, and GST." },
      { title: "Smart Matching", desc: "The system links each document to a construction job site and trade category, and flags SHA-256 duplicates." },
      { title: "Human Review", desc: "Accounts staff verify, edit, and approve extracted documents in the dedicated review queue." },
      { title: "Track Payments", desc: "Statuses update across tax invoices and quotations as items move toward payment." },
      { title: "Report & Export", desc: "Executive dashboards and CSV exports show spend by site, vendor, and trade." }
    ],
    tools: [
      "React 19 & Vite",
      "Redux Toolkit",
      "Tailwind CSS & Radix UI",
      "Recharts & Zod",
      "Node.js & Express.js",
      "Sequelize & MySQL",
      "Redis & BullMQ",
      "Google Gemini AI",
      "Google Gmail API",
      "pdf-parse",
      "JWT & Google OAuth 2.0",
      "AES & Helmet"
    ],
    testimonial: {
      quote: "KDN Creative Solutions delivered a smart and practical solution for managing our invoice processing and financial documents. The AI-powered CRM has simplified how we collect supplier invoices, extract financial information and organise documents across construction projects. The Gmail integration and automated reporting have made our workflow much more organised and easier to manage. The team understood our requirements well and turned them into a useful business solution.",
      author: "Invoice Flow CRM Client",
      role: "Construction & Accounts Payable"
    },
    links: {
      website: "",
      instagram: "",
      facebook: ""
    },
    cta: {
      label: "Discuss Your CRM Project",
      href: "/contact"
    },
    seo: {
      title: "AI Invoice Processing Software for Construction | KDN",
      description: "Invoice Flow CRM by KDN automates Gmail invoice capture, Gemini AI data extraction and site-wise reporting for construction businesses."
    }
  },
  {
    id: "bharat-docs",
    img: bharat,
    title: "Bharat Documentation & Consultancy",
    category: "Website Development & Digital Marketing",
    categories: ["Website Development", "Digital Marketing"],
    cat: "Indian Documentation & Consular Application Support · Australia",
    location: "Australia (ACT, Victoria & Melbourne)",
    industry: "Indian Documentation & Consular Application Support",
    duration: "30 days launch period",
    description: "Helping an Australia-wide Indian documentation service build trust online through a professional website, SEO-ready service pages and a social media launch for passport, OCI and PCC applicants.",
    services: [
      "Website Design & Development",
      "Local SEO",
      "AEO & Content Strategy",
      "Social Media Marketing",
      "Branding",
      "UI/UX Design",
      "Content Strategy",
      "Performance Tracking"
    ],
    challenge: "Bharat Docs needed more than a brochure website. Indian passport, OCI and PCC applicants search with urgency and want clarity, trust and privacy before sharing personal documents. The business needed a credible online presence, clearly structured service pages and a content foundation that could rank for high-intent searches across Australia. Without a defined brand voice, SEO structure or social presence, it was hard to stand apart from generic agents and reach Indians living in Australia.",
    whatWeDid: "KDN Creative Solutions designed and developed a clean, mobile-friendly website built around how applicants actually search, with dedicated pages for passport, OCI, PCC, attestation and visa support. We created an SEO and AEO content framework with direct-answer openers, FAQs and question-based headings, positioned Bharat Docs as an independent documentation service, and launched its Instagram profile with hook-based educational content and a consistent visual identity. The result is a trusted digital foundation to generate consultations and support long-term growth across Australia.",
    resultsText: "The new digital presence gave Bharat Docs a stronger foundation to connect with the Indian community across Australia. A search-focused website, clear service journeys and consistent social media marketing helped turn online visibility into meaningful enquiries: 15+ Enquiries in Month One, 10K+ Reach in 90 Days, and 50+ Enquiries in 2 Months through targeted paid advertising.",
    metrics: [
      { val: "15+", label: "Enquiries in Our First Month", icon: MessageSquare },
      { val: "10K+", label: "People Reached in 90 Days", icon: Users },
      { val: "50+", label: "Enquiries via Paid Ads", icon: Target },
      { val: "3X", label: "Growth in Brand Visibility", icon: TrendingUp }
    ],
    samples: [
      {
        type: "Website",
        title: "Designed a professional, responsive website with clear service pages, trust signals and simple consultation enquiry paths for document applicants.",
        features: ["Responsive Design", "SEO Optimised", "Clear Service Pages", "Enquiry Integration"],
        tag: "WEB DEVELOPMENT"
      },
      {
        type: "Social Media",
        title: "Launched the brand's Instagram presence with educational, hook-based content on passports, OCI and PCC, backed by a branded profile and bio.",
        features: ["Educational Content", "Branded Visuals, Post, Reels", "Profile Optimisation", "Ongoing Support"],
        tag: "SOCIAL MEDIA"
      },
      {
        type: "Marketing Strategy",
        title: "Prepared a structured SEO and AEO content plan targeting passport, OCI and PCC searches across Australia.",
        features: ["Keyword Research", "Blog Content Plan", "FAQ Content", "Lead Generation (Meta & Google Ads)"],
        tag: "DIGITAL MARKETING"
      }
    ],
    strategySteps: [
      { title: "Service-Based SEO Foundation", desc: "Researched keywords for Indian passport, OCI and PCC services, then built a page structure targeting Australia-wide and ACT and Melbourne searches." },
      { title: "AEO & Answer-Ready Content", desc: "Wrote direct-answer openers, quick-answer sections and question-based headings so content can surface in Google answers and AI search results." },
      { title: "Trust-First Website Conversion", desc: "Added clear service explanations, prominent calls to action, WhatsApp and phone contact points and enquiry forms to turn visitors into consultations." },
      { title: "Social Media Launch Strategy", desc: "Created an Instagram launch plan with educational reels, carousels and hook-led posts that answer common passport, OCI and PCC questions." },
      { title: "Compliant Brand Messaging", desc: "Positioned the business as an independent private documentation service, with clear disclaimers and no guaranteed-approval or government-affiliation claims." },
      { title: "Analytics & Performance Tracking", desc: "Recommended tracking for calls, WhatsApp clicks and form enquiries to measure lead sources and guide future optimisation." }
    ],
    tools: [
      "Google Analytics 4",
      "Google Search Console",
      "Google Business Profile",
      "Meta Business Suite",
      "Instagram",
      "WhatsApp Business",
      "Canva",
      "Figma",
      "Meta Ads",
      "Google Ads",
      "Photoshop",
      "Illustrator"
    ],
    testimonial: {
      quote: "KDN Creative Solutions helped us establish a strong digital presence with a professional website, SEO and effective marketing strategies. Their team understood our vision and delivered work that has helped us reach more people and generate enquiries. Great team to work with!",
      author: "Bharat Docs",
      role: "Client"
    },
    links: {
      website: "https://bharatdocs.com.au/",
      instagram: "https://instagram.com/bharatdocs",
      facebook: ""
    },
    seo: {
      title: "Bharat Docs Website & SEO Case Study | KDN Creative Solutions",
      description: "See how KDN Creative Solutions built a website, SEO content and Instagram launch for Bharat Docs, an Indian documentation service in Australia."
    }
  },
  {
    id: "blaze-driving-school",
    img: blaze,
    title: "Blaze Driving School",
    category: "Website Development & Digital Marketing",
    categories: ["Website Development", "Digital Marketing"],
    cat: "Driving School & Driver Education · Narre Warren, Melbourne, VIC",
    location: "Narre Warren, Melbourne, VIC",
    industry: "Driving School & Driver Education",
    duration: "60-Day Local SEO Growth Project",
    description: "Helping a Melbourne driving school attract more learner drivers through a conversion-focused website, local SEO strategy and a complete content rewrite built to rank for driving lessons in Melbourne.",
    services: [
      "Website Design & Development",
      "Local SEO",
      "Technical SEO",
      "Content Strategy",
      "Google Business Profile",
      "Branding",
      "UI/UX Design",
      "Performance Tracking",
      "Paid Advertising"
    ],
    challenge: "Melbourne's driving school market is highly competitive, and most learners choose from the first few Google results. Blaze Driving School needed a website that clearly explained its automatic lessons, VicRoads test preparation and overseas licence support while building local trust. Limited search visibility, unclear calls to action and generic service content made it hard to compete for high-intent searches like driving lessons Melbourne and automatic driving school near me.",
    whatWeDid: "KDN Creative Solutions designed and developed a fast, mobile-first website focused on one goal: getting learners to call or book. We completed a local SEO audit and rewrote the homepage, service pages, FAQs and meta tags in natural Australian English, targeting Melbourne-wide searches. We also structured pages for beginner lessons, test preparation and overseas licence conversion, set up Google Tag Manager for tracking, and prepared a technical SEO and review strategy to strengthen long-term local rankings and enquiries.",
    resultsText: "Blaze Driving School gained a stronger digital foundation to compete in Melbourne's driving education market, with a conversion-focused website, a Melbourne SEO foundation targeting automatic driving lessons and test preparation, and 3 key service journeys for beginner lessons, VicRoads test preparation and overseas licence support.",
    metrics: [
      { val: "10+", label: "Enquiries Within One Month", icon: MessageSquare },
      { val: "10+", label: "Leads via Meta Ads (1 Month)", icon: Target },
      { val: "100%", label: "Increase in Brand Visibility", icon: TrendingUp },
      { val: "6K+", label: "Melbourne Audience Reached", icon: Users }
    ],
    samples: [
      {
        type: "Website",
        title: "Designed a professional, responsive website with clear lesson pages, simple booking paths and fast mobile performance for learner drivers.",
        features: ["Responsive Design", "SEO Optimized Content", "Fast Loading", "WhatsApp & Mail Integration"],
        tag: "WEB DEVELOPMENT"
      },
      {
        type: "Local SEO & Content",
        title: "Rewrote website content and optimized service pages, FAQs and meta tags to target high-intent Melbourne driving lesson searches.",
        features: ["Local SEO Audit", "Content Rewrite", "Meta Optimization", "FAQ Content & GBP Optimized"],
        tag: "LOCAL SEO"
      },
      {
        type: "Marketing Strategy",
        title: "Prepared a structured growth plan covering local SEO, Google Business Profile, reviews and conversion tracking.",
        features: ["Keyword Strategy", "Review Strategy", "Lead Generation (Meta & Google Ads)", "Performance Tracking"],
        tag: "DIGITAL MARKETING"
      }
    ],
    strategySteps: [
      { title: "Melbourne-Wide SEO Foundation", desc: "Researched keywords for driving lessons, automatic lessons and test preparation, targeting Melbourne as a whole rather than competing suburb by suburb." },
      { title: "Service Page Architecture", desc: "Built dedicated pages for beginner lessons, VicRoads test preparation and overseas licence conversion so each service can rank for its own searches." },
      { title: "Conversion-Focused Booking Journey", desc: "Designed prominent call and book buttons, simple enquiry forms and mobile-friendly layouts to turn local searchers into booked lessons." },
      { title: "Technical SEO & Structured Data", desc: "Prepared a technical SEO checklist covering page speed, internal linking, breadcrumbs and local business schema recommendations." },
      { title: "Trust & Review Strategy", desc: "Recommended a Google review campaign, FAQs and clear service information to build credibility with learners and parents." },
      { title: "Analytics & Performance Tracking", desc: "Set up Google Tag Manager and recommended tracking for calls, bookings and form enquiries to guide ongoing optimisation." }
    ],
    tools: [
      "Google Tag Manager",
      "Google Analytics 4",
      "Google Search Console",
      "Google Business Profile",
      "Canva",
      "Figma",
      "Google Ads Manager",
      "Meta Ads",
      "Meta Business Suite",
      "Photoshop",
      "Illustrator"
    ],
    testimonial: {
      quote: "KDN Creative Solutions did an excellent job bringing our online presence to life. They understood our vision and created a modern, professional website that represents our driving school perfectly. From website design and development to SEO and digital strategy, the entire process was smooth and professional. We really appreciate their attention to detail, creativity and commitment to helping our business grow. Highly recommended!",
      author: "Blaze Driving School",
      role: "Client"
    },
    links: {
      website: "https://blazedrivingschool.com.au/",
      instagram: "",
      facebook: ""
    },
    seo: {
      title: "Blaze Driving School Website & Local SEO | KDN Creative",
      description: "See how KDN Creative Solutions built a website and local SEO strategy for Blaze Driving School to win more learner drivers across Melbourne."
    }
  },
  {
    id: "kaya-driving-school",
    img: kaya,
    title: "KAYA Driving School",
    category: "Website Development & Digital Marketing",
    cat: "Website Development & Digital Marketing · Canberra, Australia",
    location: "Canberra, Australia",
    industry: "Driving School & Driver Education",
    duration: "Website Completed in 10 Days · Digital Marketing: Ongoing",
    description: "KAYA Driving School partnered with KDN Creative Solutions from the very beginning to build a strong digital foundation. We developed a premium website, established their online presence, optimised their Google Business Profile, and executed high-performing Google Ads and Meta Ads campaigns that helped the business achieve top Google Ads rankings and generate consistent student enquiries across Canberra.",
    services: [
      "Brand Strategy",
      "Website Design & Development",
      "Google Ads Management",
      "Meta Ads Campaigns",
      "Google Business Profile Optimisation",
      "Local SEO Strategy",
      "Digital Marketing Strategy",
      "Lead Generation",
      "Social Media Setup"
    ],
    challenge: "KAYA Driving School was launching as a brand-new business in the competitive Canberra market. The objective was to build a trusted brand, establish a professional online presence, and generate consistent driving lesson bookings from day one.",
    whatWeDid: "We designed and developed a premium, mobile-friendly website, created a professional brand identity and online presence, optimised the Google Business Profile for local visibility, launched high-converting Google Ads campaigns, managed Meta Ads to generate quality student enquiries, implemented Local SEO strategies, built a scalable lead generation system, and continuously monitored and optimised campaign performance.",
    resultsText: "Achieved top Google Ads rankings for high-intent keywords, generated consistent, high-quality student enquiries, increased website traffic and booking conversions, and strengthened local visibility through Google Business Profile.",
    metrics: [
      { val: "#1", label: "Top Google Ads Position", icon: TrendingUp },
      { val: "500+", label: "Qualified Student Leads", icon: Users },
      { val: "40%+", label: "Increase in Enquiries", icon: Target },
      { val: "Top", label: "Local Google Business Visibility", icon: Globe }
    ],
    samples: [
      { type: "Premium Business Website", title: "Designed to build trust and convert visitors into lesson bookings." },
      { type: "Google Ads Campaigns", title: "Optimised search campaigns delivering top ad placements and quality leads." },
      { type: "Meta Ads Campaigns", title: "Facebook and Instagram campaigns focused on awareness and student enquiries." },
      { type: "Google Business Profile", title: "Fully optimised profile to improve local search visibility and credibility." }
    ],
    strategySteps: [
      { title: "Website Development", desc: "Designed and built a mobile-friendly premium site with conversion-focused booking CTAs." },
      { title: "Google Ads Optimisation", desc: "Constructed search campaigns targeting high-intent local driving lesson queries." },
      { title: "Meta Advertising", desc: "Developed targeted social campaigns on Facebook/Instagram to build local awareness." },
      { title: "Google Business Profile Optimisation", desc: "Secured high local listings by updating details, categories, and reviews." },
      { title: "Local SEO Strategy", desc: "Structured on-page keywords and listings metadata for top search ranking." },
      { title: "Lead Generation System", desc: "Implemented contact pathways to nurture enquiries from first-click to booking." }
    ],
    tools: [
      "Google Ads",
      "Meta Ads Manager",
      "Google Business Profile",
      "Google Analytics",
      "Google Search Console",
      "Adobe",
      "Meta Business Suite"
    ],
    testimonial: {
      quote: "We were spending a lot of money on Google without knowing where it went. KDN cleaned up our account and got us a steady flow of local student bookings.",
      author: "KAYA Driving School",
      role: "Director"
    },
    links: {
      website: "https://kayadrivingschool.com.au",
      instagram: "https://www.instagram.com/kayadrivingschool",
      facebook: "https://www.facebook.com/share/1FAeyKviq2/"
    }
  },
  {
    id: "jims-flooring",
    img: jims,
    title: "Jim's Flooring",
    category: "Home Improvement & Flooring",
    cat: "Flooring & Home Improvement · Australia",
    location: "Australia",
    industry: "Flooring & Home Improvement",
    duration: "Ongoing Digital Marketing Campaign",
    description: "Helping an Australian flooring company generate more qualified enquiries through high-performing Meta Ads campaigns, audience targeting, and strategic digital marketing designed to increase brand awareness, customer enquiries, and business growth.",
    services: [
      "Meta Ads Management",
      "Lead Generation Campaigns",
      "Marketing Strategy",
      "Audience Research & Targeting",
      "Campaign Optimisation",
      "Creative Strategy",
      "Performance Tracking",
      "Business Growth Consulting"
    ],
    challenge: "Jim's Flooring wanted to generate more qualified flooring enquiries while improving the performance of their online advertising. Their business needed a structured Meta Ads strategy capable of reaching homeowners actively looking for flooring solutions while maximising advertising return on investment and increasing overall brand visibility across Australia.",
    whatWeDid: "KDN Creative Solutions developed a data-driven performance marketing strategy focused on lead generation and business growth. We researched the ideal customer audience, built high-converting Meta Ads campaigns, optimised creative assets, refined audience targeting, and continuously monitored campaign performance to improve lead quality and reduce acquisition costs. Every campaign was designed to drive enquiries while strengthening the brand's online presence.",
    resultsText: "A structured performance marketing campaign that drove a +250% increase in qualified leads and over 100+ customer enquiries across multiple optimised campaigns.",
    metrics: [
      { val: "+250%", label: "Increase in Qualified Leads", icon: TrendingUp },
      { val: "100+", label: "Customer Enquiries Generated", icon: Target },
      { val: "Ongoing", label: "Performance Marketing Campaign", icon: Timer },
      { val: "3+", label: "Marketing Campaigns Optimised", icon: Briefcase }
    ],
    samples: [
      { type: "Meta Ads Campaigns", title: "Created conversion-focused Facebook and Instagram campaigns targeting homeowners interested in flooring installation, renovation, and replacement services." },
      { type: "Creative Strategy", title: "Designed compelling ad creatives, persuasive copywriting, and strong call-to-actions that encouraged users to enquire about flooring solutions." },
      { type: "Marketing Strategy", title: "Developed a scalable digital marketing roadmap focused on increasing qualified leads, improving campaign performance, and supporting long-term business growth." }
    ],
    strategySteps: [
      { title: "Audience Research", desc: "Identified high-intent audiences based on demographics, interests, homeowner behaviour, renovation activity, and purchasing intent." },
      { title: "Meta Advertising", desc: "Created multiple campaign structures focused on lead generation, retargeting, and brand awareness while continuously optimising for higher conversion rates." },
      { title: "Campaign Optimisation", desc: "Regularly monitored campaign performance, tested creatives, refined audience segments, and adjusted budgets to maximise return on ad spend." },
      { title: "Lead Generation Strategy", desc: "Implemented a structured enquiry funnel designed to increase lead quality while reducing cost per enquiry." },
      { title: "Performance Reporting", desc: "Tracked campaign metrics including reach, engagement, leads, click-through rate, and overall advertising performance for ongoing optimisation." }
    ],
    tools: [
      "Meta Ads Manager",
      "Meta Business Suite",
      "Facebook Lead Forms",
      "Canva",
      "Google Analytics 4",
      "Google Tag Manager",
      "Google Business Profile",
      "Microsoft Clarity"
    ],
    testimonial: {
      quote: "KDN Creative Solutions helped us build a structured marketing strategy that consistently generates quality flooring enquiries. Their Meta Ads expertise and ongoing campaign optimisation have significantly improved our online visibility and business growth.",
      author: "Jim's Flooring",
      role: "Client"
    },
    links: {
      website: "https://jimsflooring.com.au",
      instagram: "https://www.instagram.com/jims_flooring_canberra?igsh=MTVkbnhrempiYm0xcA==",
      facebook: "https://www.facebook.com/share/193GQAYspf/"
    }
  },
  {
    id: "act-roadside-mechanics",
    img: act,
    title: "ACT Roadside Mechanics",
    category: "Website Development & Digital Marketing",
    cat: "Website Development & Digital Marketing · Canberra, ACT, Australia",
    location: "Canberra, ACT, Australia",
    industry: "Mobile Mechanic & Roadside Assistance",
    duration: "90-Day Digital Growth Project",
    description: "Helping a Canberra-based mobile mechanic business increase online visibility through a high-performing website, local SEO, Meta Ads, Google Ads strategy, and a complete digital marketing roadmap designed to generate more calls and bookings.",
    services: [
      "Website Design & Development",
      "Local SEO",
      "Google Ads Strategy",
      "Meta Ads Campaign",
      "Content Strategy",
      "Social Media Marketing",
      "Branding",
      "Performance Tracking"
    ],
    challenge: "ACT Roadside Mechanics needed more than just a website—they needed a digital presence that could consistently generate local enquiries. Their online visibility was limited, advertising lacked a clear strategy, and there was no structured SEO or conversion tracking in place. Without a unified marketing approach, it was difficult to attract customers searching for emergency roadside assistance, mobile mechanic services, or vehicle repairs across Canberra.",
    whatWeDid: "KDN Creative Solutions delivered a complete digital growth strategy tailored specifically for a local automotive business. We designed and developed a modern, mobile-friendly website focused on user experience and lead generation. Alongside the website, we created a comprehensive local SEO strategy targeting high-intent Canberra search terms, planned Google Ads and Meta Ads campaigns, implemented conversion tracking, and developed a 90-day content roadmap to strengthen the client's online presence across multiple digital channels. The result is a scalable marketing foundation built to generate consistent enquiries and support long-term business growth.",
    resultsText: "A scalable marketing foundation built to generate consistent enquiries and support long-term business growth, achieving a +300% increase in website traffic and over 150+ qualified customer enquiries.",
    metrics: [
      { val: "+300%", label: "Increase in Website Traffic", icon: TrendingUp },
      { val: "150+", label: "Qualified Customer Enquiries", icon: Target },
      { val: "90 Days", label: "Digital Growth Roadmap", icon: Timer },
      { val: "4+", label: "Marketing Channels Managed", icon: Briefcase }
    ],
    samples: [
      { type: "Website", title: "Designed a professional, responsive website optimized for mobile users, fast loading speeds, and enquiry conversions." },
      { type: "Social Media", title: "Created engaging automotive content including promotional graphics, educational posts, customer-focused campaigns, and branded visuals." },
      { type: "Marketing Strategy", title: "Prepared a structured 90-day digital marketing plan covering SEO, Google Ads, Meta Ads, content marketing, and business growth initiatives." }
    ],
    strategySteps: [
      { title: "Local SEO Foundation", desc: "Performed keyword research focused on Canberra mobile mechanic and roadside assistance searches, optimizing website structure and content for higher local rankings." },
      { title: "Website Conversion Optimization", desc: "Designed clear service pages, prominent call-to-actions, click-to-call functionality, enquiry forms, and trust-building elements to improve conversion rates." },
      { title: "Google Ads Planning", desc: "Developed a search campaign strategy targeting customers actively searching for emergency roadside assistance, vehicle repairs, battery replacement, brake repairs, logbook servicing, and mobile mechanic services throughout Canberra." },
      { title: "Meta Advertising Strategy", desc: "Created audience targeting, campaign planning, creative direction, and lead generation strategies to increase local brand awareness and enquiries." },
      { title: "Content Marketing Roadmap", desc: "Produced a detailed content strategy including educational posts, maintenance tips, promotional campaigns, customer stories, reels, and seasonal marketing ideas for consistent engagement." },
      { title: "Analytics & Performance Tracking", desc: "Configured tracking recommendations to measure enquiries, phone calls, website interactions, and campaign performance for future optimization." }
    ],
    tools: [
      "WordPress",
      "Elementor Pro",
      "Google Business Profile",
      "Google Ads",
      "Google Analytics 4",
      "Google Search Console",
      "Meta Ads Manager",
      "Meta Business Suite",
      "Canva",
      "Figma",
      "Cloudflare"
    ],
    testimonial: {
      quote: "Working with KDN Creative Solutions gave our business a clear digital direction. From website development to SEO and marketing strategy, everything was professionally planned with our long-term growth in mind. We now have a strong foundation to attract more customers across Canberra.",
      author: "ACT Roadside Mechanics",
      role: "Client"
    },
    links: {
      website: "https://actroadsidemechanics.com.au",
      instagram: "https://instagram.com/actroadsidemechanics",
      facebook: "https://www.facebook.com/share/195R11byXN/"
    }
  },
  {
    id: "aht-homes",
    img: aht,
    title: "AHT Homes",
    category: "Website Development & Digital Marketing",
    categories: ["Website Development", "Digital Marketing"],
    cat: "Construction & Custom Home Building · Sydney, NSW, Australia",
    location: "Sydney, NSW, Australia",
    industry: "Custom Home Builder",
    duration: "Social Media Marketing",
    description: "Helping AHT Homes strengthen its digital presence through strategic social media marketing, premium content creation, and brand storytelling that builds trust with future homeowners across Australia.",
    services: [
      "Social Media Management",
      "Content Strategy",
      "Creative Post Design",
      "Reels Strategy",
      "Brand Identity",
      "Meta Marketing Support",
      "Community Growth",
      "Performance Reporting"
    ],
    challenge: "AHT Homes delivers high-quality custom homes, renovations, and extensions, but their social media presence needed to better reflect the premium quality of their work. The objective was to establish a consistent visual identity, showcase completed projects, educate potential homeowners, and build trust through engaging content that resonates with families planning their dream homes.",
    whatWeDid: "KDN Creative Solutions developed a tailored social media marketing strategy designed specifically for the residential construction industry. We created a premium visual identity, planned content around completed projects, custom home journeys, renovation transformations, construction insights, and client-focused storytelling. Every creative was designed to reinforce the AHT Homes brand while increasing engagement, improving brand recognition, and encouraging enquiry-driven interactions.",
    resultsText: "Our strategy ensures every post communicates professionalism, craftsmanship, and the quality homeowners can expect from AHT Homes. Delivered 180+ creative assets and published 144+ reels over 12 months of social media management.",
    metrics: [
      { val: "180+", label: "Creative Assets Delivered", icon: FileText },
      { val: "144+", label: "Reels Published", icon: Play },
      { val: "12 Months", label: "Social Media Management", icon: Timer },
      { val: "100%", label: "Brand Consistency", icon: Target }
    ],
    samples: [
      { type: "Premium Social Media Designs", title: "Designed visually appealing posts using modern layouts, premium typography, and high-quality imagery that reflects the excellence of AHT Homes." },
      { type: "Reels Strategy", title: "Planned engaging short-form videos showcasing project progress, completed homes, behind-the-scenes construction, before-and-after transformations, and builder insights." },
      { type: "Content Calendar", title: "Developed a structured monthly content plan balancing educational, promotional, inspirational, and trust-building content for consistent audience engagement." }
    ],
    strategySteps: [
      { title: "Brand Positioning", desc: "Established a premium social media presence that communicates quality craftsmanship, transparency, and trust." },
      { title: "Content Strategy", desc: "Created content pillars focused on custom home builds, renovations, extensions, progress, design tips, and stories." },
      { title: "Creative Direction", desc: "Developed a consistent visual identity featuring elegant layouts, premium colour palettes, and branded templates." },
      { title: "Audience Engagement", desc: "Planned content designed to encourage saves, shares, comments, and enquiries through educational posts." },
      { title: "Lead Generation Support", desc: "Created conversion-focused creatives with strong calls-to-action encouraging consultations and project quotes." },
      { title: "Performance Optimisation", desc: "Implemented a structured schedule and ongoing performance reviews to refine strategy based on behavior." }
    ],
    tools: [
      "Meta Business Suite",
      "Instagram",
      "Facebook",
      "Canva Pro",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Meta Ads Manager",
      "Google Drive"
    ],
    testimonial: {
      quote: "KDN Creative Solutions has elevated our social media presence with professional creatives, strategic content planning, and a consistent brand identity that truly reflects the quality of our homes.",
      author: "AHT Homes Team",
      role: "Client"
    },
    links: {
      website: "https://ahthomes.com.au",
      instagram: "https://www.instagram.com/ahthomes_au?igsh=MXU2N3NhbzB6MGk2bw==",
      facebook: "https://www.facebook.com/share/1GaFioSp6C/"
    }
  },
  {
    id: "astrorudrax",
    img: astrorudrax,
    title: "Astrorudrax",
    category: "Wellness & Spiritual Services",
    cat: "Wellness & Spiritual Services · Australia",
    location: "Australia",
    industry: "Wellness & Spiritual Services",
    duration: "Website Completed in 10 Days · Digital Marketing: Ongoing",
    description: "From launching a brand-new website to creating a complete digital marketing ecosystem, we helped Astrorudrax establish a professional online presence, attract qualified enquiries, and build long-term credibility through strategic branding, Meta Ads, Google Business Profile optimisation, and performance-driven marketing.",
    services: [
      "Brand Strategy",
      "Website Design & Development",
      "Meta Ads Campaigns",
      "Google Business Profile Optimisation",
      "Digital Marketing Strategy",
      "Content & Creative Direction",
      "Social Media Setup",
      "Lead Generation"
    ],
    challenge: "Astrorudrax was a newly established astrology brand with no digital presence. The business needed a professional identity, a conversion-focused website, and a marketing strategy capable of building trust while generating consistent enquiries in a competitive niche.",
    whatWeDid: "We designed and developed a premium SEO-friendly website, built a professional brand identity and digital presence, optimised the Google Business Profile for local visibility, planned and executed high-performing Meta Ads campaigns, developed lead generation and conversion strategies, created content direction for social media growth, and implemented tracking and performance optimisation.",
    resultsText: "Professional website launched successfully, increased online visibility across Google and Meta, generated consistent enquiries through paid advertising, and built strong brand credibility and customer trust.",
    metrics: [
      { val: "+110%", label: "Online Visibility", icon: TrendingUp },
      { val: "300+", label: "Website Visitors", icon: Users },
      { val: "60+", label: "Days Growth Campaign", icon: Timer },
      { val: "300+", label: "Qualified Leads Generated", icon: Target }
    ],
    samples: [
      { type: "Premium Business Website", title: "A fast, responsive, SEO-optimised website designed to convert visitors into consultation enquiries." },
      { type: "Meta Ads Campaigns", title: "Targeted campaigns focused on generating high-quality leads while maintaining efficient ad spend." },
      { type: "Google Business Profile", title: "Optimised listing with accurate business information, service optimisation, and improved local search visibility." }
    ],
    strategySteps: [
      { title: "Website Development", desc: "Designed and built a fast, responsive, SEO-optimized business website." },
      { title: "Digital Marketing Strategy", desc: "Developed a comprehensive launch plan integrating social content and paid ads." },
      { title: "Meta Advertising", desc: "Ran targeted campaigns designed to attract interest in spiritual readings." },
      { title: "Google Business Optimisation", desc: "Corrected local profile keywords, listing photos, and patient reviews." },
      { title: "Brand Positioning", desc: "Established a consistent trust-focused messaging across all profiles." }
    ],
    tools: [
      "Website Development",
      "Meta Ads Manager",
      "Google Business Profile",
      "Google Analytics",
      "Adobe",
      "Meta Business Suite",
      "Google Search Console"
    ],
    testimonial: {
      quote: "KDN Creative Solutions gave us a content playbook that instantly changed how we get bookings. The script guidelines and DM funnel saved us hours of manual typing.",
      author: "Astrorudrax Team",
      role: "Founder & Lead Astrologer"
    },
    links: {
      website: "https://astrorudrax.com",
      instagram: "https://www.instagram.com/astrorudrax?igsh=c3pxNnFoaGc1aWJj",
      facebook: "https://www.facebook.com/share/1Bnc8ZSmyV/"
    }
  },
  {
    id: "samvaad-care",
    img: samvadcare,
    title: "Samvaad Care",
    category: "Healthcare & Mental Wellness",
    cat: "Mental Health & Wellness · India",
    location: "India",
    industry: "Mental Health & Wellness",
    duration: "Ongoing Digital Growth Partnership",
    description: "Partnering with a modern mental wellness platform to build a strong digital foundation through branding, content strategy, website optimization, and performance marketing designed to increase awareness and app engagement.",
    services: [
      "Digital Marketing Strategy",
      "Social Media Management",
      "Meta Ads Strategy",
      "Website Audit & Optimization",
      "Content Strategy",
      "Brand Identity",
      "Creative Design",
      "Performance Marketing"
    ],
    challenge: "Samvaad Care is building a trusted platform that makes mental healthcare more accessible through professional therapy and emotional wellness support. As a growing brand, the challenge was to establish a consistent digital presence, educate audiences about mental health, strengthen brand awareness, and create a marketing strategy capable of driving long-term user engagement and app adoption.",
    whatWeDid: "KDN Creative Solutions partnered with Samvaad Care to create a scalable digital marketing foundation focused on awareness, trust, and sustainable growth. Our team developed a complete marketing strategy covering content planning, social media management, creative design, Meta Ads planning, website improvement recommendations, and audience engagement. We also created a structured content roadmap designed to educate users, reduce the stigma around mental health, and build meaningful connections across digital platforms. The strategy is designed to help Samvaad Care grow its online community while supporting future app downloads and user acquisition campaigns.",
    resultsText: "A structured growth strategy roadmap that planned 50+ content ideas and created a multi-channel digital marketing strategy for an ongoing growth partnership.",
    metrics: [
      { val: "90 Days", label: "Growth Strategy Roadmap", icon: Timer },
      { val: "50+", label: "Content Ideas Planned", icon: FileText },
      { val: "Multi-Channel", label: "Digital Marketing Strategy", icon: Target },
      { val: "Ongoing", label: "Growth Partnership", icon: Users }
    ],
    samples: [
      { type: "Brand Content", title: "Designed clean, calming, and informative social media creatives aligned with the brand's mission of making mental healthcare approachable and accessible." },
      { type: "Content Strategy", title: "Developed educational content pillars including emotional wellness, therapy awareness, self-care, workplace mental health, anxiety, stress management, and community engagement." },
      { type: "Performance Marketing", title: "Planned audience-focused Meta Ads campaigns to increase brand awareness, drive website traffic, and support future app download objectives." }
    ],
    strategySteps: [
      { title: "Brand Positioning", desc: "Created a digital communication strategy focused on trust, empathy, education, and accessibility to strengthen Samvaad Care's online identity." },
      { title: "Content Marketing Roadmap", desc: "Built a structured 90-day content calendar featuring educational posts, reels, awareness campaigns, expert insights, mental wellness tips, testimonials, and engagement-focused content." },
      { title: "Meta Ads Strategy", desc: "Designed campaign structures targeting users interested in mental wellness, therapy, emotional health, stress management, and self-care with objectives focused on awareness and engagement." },
      { title: "Website Experience Review", desc: "Provided recommendations to improve user experience, strengthen conversion opportunities, optimize content structure, and support future SEO growth." },
      { title: "Creative Direction", desc: "Established a consistent visual style using calming colors, clean layouts, modern typography, and emotionally relatable imagery that reflects the brand's mission." },
      { title: "Digital Growth Framework", desc: "Created a scalable marketing plan covering organic content, paid advertising, campaign optimization, audience nurturing, and long-term brand growth." }
    ],
    tools: [
      "Meta Ads Manager",
      "Instagram",
      "Facebook",
      "Canva",
      "Figma",
      "Google Analytics 4",
      "Google Search Console",
      "Photoshop",
      "Notion",
      "Google Workspace"
    ],
    testimonial: {
      quote: "KDN Creative Solutions has helped us establish a clear digital marketing direction with thoughtful content planning, creative strategy, and a structured roadmap aligned with our vision of making mental healthcare more accessible.",
      author: "Samvaad Care Team",
      role: "Client"
    },
    links: {
      website: "https://samvaadcare.com",
      instagram: "https://www.instagram.com/samvaad.care?igsh=OGdyc2Iza2ZjaHYz",
      facebook: "https://www.facebook.com/share/1ExvDou4m9/"
    }
  },
  {
    id: "kiddos-style",
    img: kiddos,
    title: "Kiddos Style",
    category: "Fashion & Retail",
    cat: "Kids Fashion & Retail · Gujarat, India",
    location: "Gujarat, India",
    industry: "Kids Fashion & Retail",
    duration: "Ongoing Digital Marketing",
    description: "Kiddos Style partnered with KDN Creative Solutions to strengthen its digital presence and attract more customers through a results-driven marketing strategy. We established their Google and Meta business platforms, launched targeted Meta Ads campaigns, and developed growth-focused marketing strategies that increased brand awareness, generated quality enquiries, and drove more customers to their kids wear store.",
    services: [
      "Meta Business Setup",
      "Google Business Profile Setup",
      "Meta Ads Management",
      "Digital Marketing Strategy",
      "Lead Generation",
      "Brand Awareness Campaigns",
      "Audience Targeting",
      "Performance Optimisation"
    ],
    challenge: "Kiddos Style wanted to increase brand awareness, attract more local customers, and generate consistent enquiries in a competitive retail market. The business also required a professionally configured Google and Meta ecosystem to support paid advertising and long-term digital growth.",
    whatWeDid: "We configured the Google Business Profile for local search visibility, set up the Meta Business Suite and advertising assets, created high-converting Meta Ads campaigns, developed audience targeting strategies for local customers, planned promotional campaigns to increase store visits, and built a scalable marketing strategy for long-term business growth.",
    resultsText: "Increased customer enquiries through Meta Ads, expanded local brand awareness across Facebook and Instagram, improved Google Business visibility and credibility, and generated more store visits through targeted campaigns.",
    metrics: [
      { val: "3X+", label: "Increase in Customer Enquiries", icon: TrendingUp },
      { val: "150K+", label: "Local Audience Reached", icon: Users },
      { val: "45%+", label: "Increase in Store Engagement", icon: Target },
      { val: "100%", label: "Google & Meta Setup", icon: Globe }
    ],
    samples: [
      { type: "Google Business Profile Setup", title: "Configured and optimised the business profile to improve local search visibility and customer trust." },
      { type: "Meta Business Setup", title: "Established Meta Business Suite, advertising assets, and campaign tracking." },
      { type: "Meta Ads Campaigns", title: "Created targeted campaigns to increase enquiries, promote offers, and drive store visits." },
      { type: "Growth Marketing Strategy", title: "Developed a long-term roadmap combining audience targeting, promotions, and performance optimisation." }
    ],
    strategySteps: [
      { title: "Google Business Optimisation", desc: "Configured and optimised Google Business Profile to improve local search visibility." },
      { title: "Meta Advertising", desc: "Set up and ran targeted Meta Ads campaigns focused on lead generation and local reach." },
      { title: "Audience Targeting", desc: "Designed targeted segments for local parents and buyers based on local demographics." },
      { title: "Promotional Campaigns", desc: "Developed discount offers and seasonal promotions to attract physical store foot traffic." },
      { title: "Performance Optimisation", desc: "Monitored campaign data to adjust bids, budgets, and creatives for maximum ROI." }
    ],
    tools: [
      "Meta Business Suite",
      "Meta Ads Manager",
      "Google Business Profile",
      "Google Analytics",
      "Google Search Console"
    ],
    testimonial: {
      quote: "KDN Creative Solutions helped us build a clear strategy that actually brought more customers to our store. The plan was simple, effective, and perfect for our budget.",
      author: "Kiddos Style Team",
      role: "Store Owner"
    },
    links: {
      website: "",
      instagram: "https://www.instagram.com/kiddos_kidsstyle?igsh=MW9iYmJwazRmc2Nvcg==",
      facebook: "https://www.facebook.com/share/1Bjshf1P2i/"
    }
  },
  {
    id: "patel-traders",
    img: pateltraders,
    title: "Patel Traders",
    category: "E-commerce",
    cat: "Educational Supplies & Trading · Gujarat, India",
    location: "Gujarat, India",
    industry: "Educational Supplies & Trading",
    duration: "Website Completed in 20 Days · Ongoing Digital Marketing",
    description: "A complete digital transformation for Patel Traders, combining a modern business website with strategic digital marketing to increase online visibility, showcase educational products, and generate quality business enquiries from schools, colleges, and institutions.",
    services: [
      "Website Design",
      "Website Development",
      "UI/UX Design",
      "Product Catalogue Development",
      "Meta Ads Management",
      "Social Media Management",
      "Creative Design",
      "Content Marketing",
      "Lead Generation",
      "Performance Marketing",
      "Brand Strategy"
    ],
    challenge: "Patel Traders needed more than just a website. The company required a professional digital presence capable of showcasing hundreds of educational products while also attracting schools, colleges, coaching institutes, and educational organisations through strategic online marketing. The objective was to build brand credibility, improve visibility, and generate consistent business enquiries.",
    whatWeDid: "KDN Creative Solutions designed and developed a modern business website featuring organised product categories, responsive layouts, enquiry forms, and an intuitive user experience. Alongside the website launch, we implemented an ongoing digital marketing strategy that includes Meta advertising, social media management, creative content, and performance marketing to increase brand awareness and generate qualified leads.",
    resultsText: "The website has provided Patel Traders with a strong professional online presence, making it easier for customers to browse products and submit enquiries. Through continuous digital marketing efforts, the brand has increased its online visibility, strengthened customer engagement, and established a scalable foundation for long-term business growth.",
    metrics: [
      { val: "500+", label: "Educational Supplies Products", icon: FileText },
      { val: "20 Days", label: "Website Design to Launch", icon: Timer },
      { val: "Ongoing", label: "Digital Marketing Campaigns", icon: Users },
      { val: "95+", label: "Website Performance Score", icon: TrendingUp }
    ],
    samples: [
      { type: "Business Website", title: "Designed and developed a responsive website showcasing educational supplies, laboratory products, and institutional solutions." },
      { type: "Product Catalogue", title: "Created structured product pages allowing customers to easily browse multiple categories and request quotations." },
      { type: "Social Media Marketing", title: "Designed engaging creatives and managed social media campaigns to improve brand visibility and audience engagement." },
      { type: "Meta Advertising", title: "Executed targeted advertising campaigns focused on increasing product awareness, generating enquiries, and reaching educational institutions." }
    ],
    strategySteps: [
      { title: "Website Strategy", desc: "Built a professional business website focused on user experience, product presentation, and enquiry generation." },
      { title: "Brand Positioning", desc: "Established a consistent digital identity across the website and social media platforms." },
      { title: "Performance Marketing", desc: "Launched Meta Ads campaigns targeting schools, colleges, educational institutions, and wholesale buyers." },
      { title: "Content Strategy", desc: "Created product-focused creatives and informative content to increase customer engagement and brand awareness." },
      { title: "Continuous Optimisation", desc: "Regularly analyse campaign performance, optimise creatives, and improve website performance to maximise enquiry generation." }
    ],
    tools: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "Figma",
      "Meta Business Suite",
      "Meta Ads Manager",
      "Canva",
      "Google Analytics",
      "Google Search Console"
    ],
    testimonial: {
      quote: "KDN gave our business a proper online presence. Customers can now find us easily and contact us directly through the website.",
      author: "Patel Traders Team",
      role: "Managing Director"
    },
    links: {
      website: "https://www.pateltradersguj.in",
      instagram: "https://www.instagram.com/pateltradersguj?igsh=MXF5dHhlejdpNmRoMw==",
      facebook: ""
    }
  },
  {
    id: "astrorudrax",
    img: astrorudrax,
    title: "Astrorudrax",
    category: "Website Development & Digital Marketing",
    categories: ["Website Development", "Digital Marketing"],
    cat: "Wellness & Spiritual Services · Australia",
    location: "Australia",
    industry: "Wellness & Spiritual Services",
    duration: "Website Completed in 10 Days · Digital Marketing: Ongoing",
    description: "From launching a brand-new website to creating a complete digital marketing ecosystem, we helped Astrorudrax establish a professional online presence, attract qualified enquiries, and build long-term credibility through strategic branding, Meta Ads, Google Business Profile optimisation, and performance-driven marketing.",
    services: [
      "Brand Strategy",
      "Website Design & Development",
      "Meta Ads Campaigns",
      "Google Business Profile Optimisation",
      "Digital Marketing Strategy",
      "Content & Creative Direction",
      "Social Media Setup",
      "Lead Generation"
    ],
    challenge: "Astrorudrax was a newly established astrology brand with no digital presence. The business needed a professional identity, a conversion-focused website, and a marketing strategy capable of building trust while generating consistent enquiries in a competitive niche.",
    whatWeDid: "We designed and developed a premium SEO-friendly website, built a professional brand identity and digital presence, optimised the Google Business Profile for local visibility, planned and executed high-performing Meta Ads campaigns, developed lead generation and conversion strategies, created content direction for social media growth, and implemented tracking and performance optimisation.",
    resultsText: "Professional website launched successfully, increased online visibility across Google and Meta, generated consistent enquiries through paid advertising, and built strong brand credibility and customer trust.",
    metrics: [
      { val: "+110%", label: "Online Visibility", icon: TrendingUp },
      { val: "300+", label: "Website Visitors", icon: Users },
      { val: "60+", label: "Days Growth Campaign", icon: Timer },
      { val: "300+", label: "Qualified Leads Generated", icon: Target }
    ],
    samples: [
      { type: "Premium Business Website", title: "A fast, responsive, SEO-optimised website designed to convert visitors into consultation enquiries." },
      { type: "Meta Ads Campaigns", title: "Targeted campaigns focused on generating high-quality leads while maintaining efficient ad spend." },
      { type: "Google Business Profile", title: "Optimised listing with accurate business information, service optimisation, and improved local search visibility." }
    ],
    strategySteps: [
      { title: "Website Development", desc: "Designed and built a fast, responsive, SEO-optimized business website." },
      { title: "Digital Marketing Strategy", desc: "Developed a comprehensive launch plan integrating social content and paid ads." },
      { title: "Meta Advertising", desc: "Ran targeted campaigns designed to attract interest in spiritual readings." },
      { title: "Google Business Optimisation", desc: "Corrected local profile keywords, listing photos, and patient reviews." },
      { title: "Brand Positioning", desc: "Established a consistent trust-focused messaging across all profiles." }
    ],
    tools: [
      "Website Development",
      "Meta Ads Manager",
      "Google Business Profile",
      "Google Analytics",
      "Adobe",
      "Meta Business Suite",
      "Google Search Console"
    ],
    testimonial: {
      quote: "KDN Creative Solutions gave us a content playbook that instantly changed how we get bookings. The script guidelines and DM funnel saved us hours of manual typing.",
      author: "Astrorudrax Team",
      role: "Founder & Lead Astrologer"
    },
    links: {
      website: "https://astrorudrax.com",
      instagram: "https://instagram.com/astrorudrax",
      facebook: "https://facebook.com/astrorudrax"
    }
  },
  {
    id: "act-roadside-mechanics",
    img: act,
    title: "ACT Roadside Mechanics",
    category: "Website Development & Digital Marketing",
    categories: ["Website Development", "Digital Marketing"],
    cat: "Mobile Mechanic & Roadside Assistance · Canberra, ACT, Australia",
    location: "Canberra, ACT, Australia",
    industry: "Mobile Mechanic & Roadside Assistance",
    duration: "90-Day Digital Growth Project",
    description: "Helping a Canberra-based mobile mechanic business increase online visibility through a high-performing website, local SEO, Meta Ads, Google Ads strategy, and a complete digital marketing roadmap designed to generate more calls and bookings.",
    services: [
      "Website Design & Development",
      "Local SEO",
      "Google Ads Strategy",
      "Meta Ads Campaign",
      "Content Strategy",
      "Social Media Marketing",
      "Branding",
      "Performance Tracking"
    ],
    challenge: "ACT Roadside Mechanics needed more than just a website—they needed a digital presence that could consistently generate local enquiries. Their online visibility was limited, advertising lacked a clear strategy, and there was no structured SEO or conversion tracking in place. Without a unified marketing approach, it was difficult to attract customers searching for emergency roadside assistance, mobile mechanic services, or vehicle repairs across Canberra.",
    whatWeDid: "KDN Creative Solutions delivered a complete digital growth strategy tailored specifically for a local automotive business. We designed and developed a modern, mobile-friendly website focused on user experience and lead generation. Alongside the website, we created a comprehensive local SEO strategy targeting high-intent Canberra search terms, planned Google Ads and Meta Ads campaigns, implemented conversion tracking, and developed a 90-day content roadmap to strengthen the client's online presence across multiple digital channels. The result is a scalable marketing foundation built to generate consistent enquiries and support long-term business growth.",
    resultsText: "A scalable marketing foundation built to generate consistent enquiries and support long-term business growth, achieving a +300% increase in website traffic and over 150+ qualified customer enquiries.",
    metrics: [
      { val: "+300%", label: "Increase in Website Traffic", icon: TrendingUp },
      { val: "150+", label: "Qualified Customer Enquiries", icon: Target },
      { val: "90 Days", label: "Digital Growth Roadmap", icon: Timer },
      { val: "4+", label: "Marketing Channels Managed", icon: Briefcase }
    ],
    samples: [
      { type: "Website", title: "Designed a professional, responsive website optimized for mobile users, fast loading speeds, and enquiry conversions." },
      { type: "Social Media", title: "Created engaging automotive content including promotional graphics, educational posts, customer-focused campaigns, and branded visuals." },
      { type: "Marketing Strategy", title: "Prepared a structured 90-day digital marketing plan covering SEO, Google Ads, Meta Ads, content marketing, and business growth initiatives." }
    ],
    strategySteps: [
      { title: "Local SEO Foundation", desc: "Performed keyword research focused on Canberra mobile mechanic and roadside assistance searches, optimizing website structure and content for higher local rankings." },
      { title: "Website Conversion Optimization", desc: "Designed clear service pages, prominent call-to-actions, click-to-call functionality, enquiry forms, and trust-building elements to improve conversion rates." },
      { title: "Google Ads Planning", desc: "Developed a search campaign strategy targeting customers actively searching for emergency roadside assistance, vehicle repairs, battery replacement, brake repairs, logbook servicing, and mobile mechanic services throughout Canberra." },
      { title: "Meta Advertising Strategy", desc: "Created audience targeting, campaign planning, creative direction, and lead generation strategies to increase local brand awareness and enquiries." },
      { title: "Content Marketing Roadmap", desc: "Produced a detailed content strategy including educational posts, maintenance tips, promotional campaigns, customer stories, reels, and seasonal marketing ideas for consistent engagement." },
      { title: "Analytics & Performance Tracking", desc: "Configured tracking recommendations to measure enquiries, phone calls, website interactions, and campaign performance for future optimization." }
    ],
    tools: [
      "WordPress",
      "Elementor Pro",
      "Google Business Profile",
      "Google Ads",
      "Google Analytics 4",
      "Google Search Console",
      "Meta Ads Manager",
      "Meta Business Suite",
      "Canva",
      "Figma",
      "Cloudflare"
    ],
    testimonial: {
      quote: "Working with KDN Creative Solutions gave our business a clear digital direction. From website development to SEO and marketing strategy, everything was professionally planned with our long-term growth in mind. We now have a strong foundation to attract more customers across Canberra.",
      author: "ACT Roadside Mechanics",
      role: "Client"
    },
    links: {
      website: "https://actroadsidemechanics.com.au",
      instagram: "https://instagram.com/actroadsidemechanics",
      facebook: "https://facebook.com/actroadsidemechanics"
    }
  },
  {
    id: "kaya-driving-school",
    img: kaya,
    title: "KAYA Driving School",
    category: "Website Development & Digital Marketing",
    categories: ["Website Development", "Digital Marketing"],
    cat: "Driving School & Driver Education · Canberra, Australia",
    location: "Canberra, Australia",
    industry: "Driving School & Driver Education",
    duration: "Website Completed in 10 Days · Digital Marketing: Ongoing",
    description: "KAYA Driving School partnered with KDN Creative Solutions from the very beginning to build a strong digital foundation. We developed a premium website, established their online presence, optimised their Google Business Profile, and executed high-performing Google Ads and Meta Ads campaigns that helped the business achieve top Google Ads rankings and generate consistent student enquiries across Canberra.",
    services: [
      "Brand Strategy",
      "Website Design & Development",
      "Google Ads Management",
      "Meta Ads Campaigns",
      "Google Business Profile Optimisation",
      "Local SEO Strategy",
      "Digital Marketing Strategy",
      "Lead Generation",
      "Social Media Setup"
    ],
    challenge: "KAYA Driving School was launching as a brand-new business in the competitive Canberra market. The objective was to build a trusted brand, establish a professional online presence, and generate consistent driving lesson bookings from day one.",
    whatWeDid: "We designed and developed a premium, mobile-friendly website, created a professional brand identity and online presence, optimised the Google Business Profile for local visibility, launched high-converting Google Ads campaigns, managed Meta Ads to generate quality student enquiries, implemented Local SEO strategies, built a scalable lead generation system, and continuously monitored and optimised campaign performance.",
    resultsText: "Achieved top Google Ads rankings for high-intent keywords, generated consistent, high-quality student enquiries, increased website traffic and booking conversions, and strengthened local visibility through Google Business Profile.",
    metrics: [
      { val: "#1", label: "Top Google Ads Position", icon: TrendingUp },
      { val: "500+", label: "Qualified Student Leads", icon: Users },
      { val: "40%+", label: "Increase in Enquiries", icon: Target },
      { val: "Top", label: "Local Google Business Visibility", icon: Globe }
    ],
    samples: [
      { type: "Premium Business Website", title: "Designed to build trust and convert visitors into lesson bookings." },
      { type: "Google Ads Campaigns", title: "Optimised search campaigns delivering top ad placements and quality leads." },
      { type: "Meta Ads Campaigns", title: "Facebook and Instagram campaigns focused on awareness and student enquiries." },
      { type: "Google Business Profile", title: "Fully optimised profile to improve local search visibility and credibility." }
    ],
    strategySteps: [
      { title: "Website Development", desc: "Designed and built a mobile-friendly premium site with conversion-focused booking CTAs." },
      { title: "Google Ads Optimisation", desc: "Constructed search campaigns targeting high-intent local driving lesson queries." },
      { title: "Meta Advertising", desc: "Developed targeted social campaigns on Facebook/Instagram to build local awareness." },
      { title: "Google Business Profile Optimisation", desc: "Secured high local listings by updating details, categories, and reviews." },
      { title: "Local SEO Strategy", desc: "Structured on-page keywords and listings metadata for top search ranking." },
      { title: "Lead Generation System", desc: "Implemented contact pathways to nurture enquiries from first-click to booking." }
    ],
    tools: [
      "Google Ads",
      "Meta Ads Manager",
      "Google Business Profile",
      "Google Analytics",
      "Google Search Console",
      "Adobe",
      "Meta Business Suite"
    ],
    testimonial: {
      quote: "We were spending a lot of money on Google without knowing where it went. KDN cleaned up our account and got us a steady flow of local student bookings.",
      author: "KAYA Driving School",
      role: "Director"
    },
    links: {
      website: "https://kayadrivingschool.com.au",
      instagram: "https://instagram.com/kayadrivingschool",
      facebook: "https://facebook.com/kayadrivingschool"
    }
  },
  {
    id: "samvaad-care",
    img: samvadcare,
    title: "Samvaad Care",
    category: "Digital Marketing",
    cat: "Mental Health & Wellness · India",
    location: "India",
    industry: "Mental Health & Wellness",
    duration: "Ongoing Digital Growth Partnership",
    description: "Partnering with a modern mental wellness platform to build a strong digital foundation through branding, content strategy, website optimization, and performance marketing designed to increase awareness and app engagement.",
    services: [
      "Digital Marketing Strategy",
      "Social Media Management",
      "Meta Ads Strategy",
      "Website Audit & Optimization",
      "Content Strategy",
      "Brand Identity",
      "Creative Design",
      "Performance Marketing"
    ],
    challenge: "Samvaad Care is building a trusted platform that makes mental healthcare more accessible through professional therapy and emotional wellness support. As a growing brand, the challenge was to establish a consistent digital presence, educate audiences about mental health, strengthen brand awareness, and create a marketing strategy capable of driving long-term user engagement and app adoption.",
    whatWeDid: "KDN Creative Solutions partnered with Samvaad Care to create a scalable digital marketing foundation focused on awareness, trust, and sustainable growth. Our team developed a complete marketing strategy covering content planning, social media management, creative design, Meta Ads planning, website improvement recommendations, and audience engagement. We also created a structured content roadmap designed to educate users, reduce the stigma around mental health, and build meaningful connections across digital platforms. The strategy is designed to help Samvaad Care grow its online community while supporting future app downloads and user acquisition campaigns.",
    resultsText: "A structured growth strategy roadmap that planned 50+ content ideas and created a multi-channel digital marketing strategy for an ongoing growth partnership.",
    metrics: [
      { val: "90 Days", label: "Growth Strategy Roadmap", icon: Timer },
      { val: "50+", label: "Content Ideas Planned", icon: FileText },
      { val: "Multi-Channel", label: "Digital Marketing Strategy", icon: Target },
      { val: "Ongoing", label: "Growth Partnership", icon: Users }
    ],
    samples: [
      { type: "Brand Content", title: "Designed clean, calming, and informative social media creatives aligned with the brand's mission of making mental healthcare approachable and accessible." },
      { type: "Content Strategy", title: "Developed educational content pillars including emotional wellness, therapy awareness, self-care, workplace mental health, anxiety, stress management, and community engagement." },
      { type: "Performance Marketing", title: "Planned audience-focused Meta Ads campaigns to increase brand awareness, drive website traffic, and support future app download objectives." }
    ],
    strategySteps: [
      { title: "Brand Positioning", desc: "Created a digital communication strategy focused on trust, empathy, education, and accessibility to strengthen Samvaad Care's online identity." },
      { title: "Content Marketing Roadmap", desc: "Built a structured 90-day content calendar featuring educational posts, reels, awareness campaigns, expert insights, mental wellness tips, testimonials, and engagement-focused content." },
      { title: "Meta Ads Strategy", desc: "Designed campaign structures targeting users interested in mental wellness, therapy, emotional health, stress management, and self-care with objectives focused on awareness and engagement." },
      { title: "Website Experience Review", desc: "Provided recommendations to improve user experience, strengthen conversion opportunities, optimize content structure, and support future SEO growth." },
      { title: "Creative Direction", desc: "Established a consistent visual style using calming colors, clean layouts, modern typography, and emotionally relatable imagery that reflects the brand's mission." },
      { title: "Digital Growth Framework", desc: "Created a scalable marketing plan covering organic content, paid advertising, campaign optimization, audience nurturing, and long-term brand growth." }
    ],
    tools: [
      "Meta Ads Manager",
      "Instagram",
      "Facebook",
      "Canva",
      "Figma",
      "Google Analytics 4",
      "Google Search Console",
      "Photoshop",
      "Notion",
      "Google Workspace"
    ],
    testimonial: {
      quote: "KDN Creative Solutions has helped us establish a clear digital marketing direction with thoughtful content planning, creative strategy, and a structured roadmap aligned with our vision of making mental healthcare more accessible.",
      author: "Samvaad Care Team",
      role: "Client"
    },
    links: {
      website: "https://samvaadcare.com",
      instagram: "https://instagram.com/samvaadcare",
      facebook: "https://facebook.com/samvaadcare"
    }
  },
  {
    id: "jims-flooring",
    img: jims,
    title: "Jim's Flooring",
    category: "Website Development",
    cat: "Flooring & Home Improvement · Australia",
    location: "Australia",
    industry: "Flooring & Home Improvement",
    duration: "Ongoing Digital Marketing Campaign",
    description: "Helping an Australian flooring company generate more qualified enquiries through high-performing Meta Ads campaigns, audience targeting, and strategic digital marketing designed to increase brand awareness, customer enquiries, and business growth.",
    services: [
      "Meta Ads Management",
      "Lead Generation Campaigns",
      "Marketing Strategy",
      "Audience Research & Targeting",
      "Campaign Optimisation",
      "Creative Strategy",
      "Performance Tracking",
      "Business Growth Consulting"
    ],
    challenge: "Jim's Flooring wanted to generate more qualified flooring enquiries while improving the performance of their online advertising. Their business needed a structured Meta Ads strategy capable of reaching homeowners actively looking for flooring solutions while maximising advertising return on investment and increasing overall brand visibility across Australia.",
    whatWeDid: "KDN Creative Solutions developed a data-driven performance marketing strategy focused on lead generation and business growth. We researched the ideal customer audience, built high-converting Meta Ads campaigns, optimised creative assets, refined audience targeting, and continuously monitored campaign performance to improve lead quality and reduce acquisition costs. Every campaign was designed to drive enquiries while strengthening the brand's online presence.",
    resultsText: "A structured performance marketing campaign that drove a +250% increase in qualified leads and over 100+ customer enquiries across multiple optimised campaigns.",
    metrics: [
      { val: "+250%", label: "Increase in Qualified Leads", icon: TrendingUp },
      { val: "100+", label: "Customer Enquiries Generated", icon: Target },
      { val: "Ongoing", label: "Performance Marketing Campaign", icon: Timer },
      { val: "3+", label: "Marketing Campaigns Optimised", icon: Briefcase }
    ],
    samples: [
      { type: "Meta Ads Campaigns", title: "Created conversion-focused Facebook and Instagram campaigns targeting homeowners interested in flooring installation, renovation, and replacement services." },
      { type: "Creative Strategy", title: "Designed compelling ad creatives, persuasive copywriting, and strong call-to-actions that encouraged users to enquire about flooring solutions." },
      { type: "Marketing Strategy", title: "Developed a scalable digital marketing roadmap focused on increasing qualified leads, improving campaign performance, and supporting long-term business growth." }
    ],
    strategySteps: [
      { title: "Audience Research", desc: "Identified high-intent audiences based on demographics, interests, homeowner behaviour, renovation activity, and purchasing intent." },
      { title: "Meta Advertising", desc: "Created multiple campaign structures focused on lead generation, retargeting, and brand awareness while continuously optimising for higher conversion rates." },
      { title: "Campaign Optimisation", desc: "Regularly monitored campaign performance, tested creatives, refined audience segments, and adjusted budgets to maximise return on ad spend." },
      { title: "Lead Generation Strategy", desc: "Implemented a structured enquiry funnel designed to increase lead quality while reducing cost per enquiry." },
      { title: "Performance Reporting", desc: "Tracked campaign metrics including reach, engagement, leads, click-through rate, and overall advertising performance for ongoing optimisation." }
    ],
    tools: [
      "Meta Ads Manager",
      "Meta Business Suite",
      "Facebook Lead Forms",
      "Canva",
      "Google Analytics 4",
      "Google Tag Manager",
      "Google Business Profile",
      "Microsoft Clarity"
    ],
    testimonial: {
      quote: "KDN Creative Solutions helped us build a structured marketing strategy that consistently generates quality flooring enquiries. Their Meta Ads expertise and ongoing campaign optimisation have significantly improved our online visibility and business growth.",
      author: "Jim's Flooring",
      role: "Client"
    },
    links: {
      website: "https://jimsflooring.com.au",
      instagram: "https://instagram.com/jimsflooring",
      facebook: "https://facebook.com/jimsflooring"
    }
  },
  {
    id: "kiddos-style",
    img: kiddos,
    title: "Kiddos Style",
    category: "Digital Marketing",
    cat: "Kids Fashion & Retail · Gujarat, India",
    location: "Gujarat, India",
    industry: "Kids Fashion & Retail",
    duration: "Ongoing Digital Marketing",
    description: "Kiddos Style partnered with KDN Creative Solutions to strengthen its digital presence and attract more customers through a results-driven marketing strategy. We established their Google and Meta business platforms, launched targeted Meta Ads campaigns, and developed growth-focused marketing strategies that increased brand awareness, generated quality enquiries, and drove more customers to their kids wear store.",
    services: [
      "Meta Business Setup",
      "Google Business Profile Setup",
      "Meta Ads Management",
      "Digital Marketing Strategy",
      "Lead Generation",
      "Brand Awareness Campaigns",
      "Audience Targeting",
      "Performance Optimisation"
    ],
    challenge: "Kiddos Style wanted to increase brand awareness, attract more local customers, and generate consistent enquiries in a competitive retail market. The business also required a professionally configured Google and Meta ecosystem to support paid advertising and long-term digital growth.",
    whatWeDid: "We configured the Google Business Profile for local search visibility, set up the Meta Business Suite and advertising assets, created high-converting Meta Ads campaigns, developed audience targeting strategies for local customers, planned promotional campaigns to increase store visits, and built a scalable marketing strategy for long-term business growth.",
    resultsText: "Increased customer enquiries through Meta Ads, expanded local brand awareness across Facebook and Instagram, improved Google Business visibility and credibility, and generated more store visits through targeted campaigns.",
    metrics: [
      { val: "3X+", label: "Increase in Customer Enquiries", icon: TrendingUp },
      { val: "150K+", label: "Local Audience Reached", icon: Users },
      { val: "45%+", label: "Increase in Store Engagement", icon: Target },
      { val: "100%", label: "Google & Meta Setup", icon: Globe }
    ],
    samples: [
      { type: "Google Business Profile Setup", title: "Configured and optimised the business profile to improve local search visibility and customer trust." },
      { type: "Meta Business Setup", title: "Established Meta Business Suite, advertising assets, and campaign tracking." },
      { type: "Meta Ads Campaigns", title: "Created targeted campaigns to increase enquiries, promote offers, and drive store visits." },
      { type: "Growth Marketing Strategy", title: "Developed a long-term roadmap combining audience targeting, promotions, and performance optimisation." }
    ],
    strategySteps: [
      { title: "Google Business Optimisation", desc: "Configured and optimised Google Business Profile to improve local search visibility." },
      { title: "Meta Advertising", desc: "Set up and ran targeted Meta Ads campaigns focused on lead generation and local reach." },
      { title: "Audience Targeting", desc: "Designed targeted segments for local parents and buyers based on local demographics." },
      { title: "Promotional Campaigns", desc: "Developed discount offers and seasonal promotions to attract physical store foot traffic." },
      { title: "Performance Optimisation", desc: "Monitored campaign data to adjust bids, budgets, and creatives for maximum ROI." }
    ],
    tools: [
      "Meta Business Suite",
      "Meta Ads Manager",
      "Google Business Profile",
      "Google Analytics",
      "Google Search Console"
    ],
    testimonial: {
      quote: "KDN Creative Solutions helped us build a clear strategy that actually brought more customers to our store. The plan was simple, effective, and perfect for our budget.",
      author: "Kiddos Style Team",
      role: "Store Owner"
    },
    links: {
      website: "https://kiddosstyle.com",
      instagram: "https://instagram.com/kiddosstyle",
      facebook: "https://facebook.com/kiddosstyle"
    }
  },
  {
    id: "sujala-patel",
    img: sapatel,
    title: "S A Patel",
    category: "Website Development",
    cat: "Personal Brand & Professional Services · India",
    location: "India",
    industry: "Personal Brand & Professional Services",
    duration: "Website Completed in 21 Days",
    description: "S A Patel partnered with KDN Creative Solutions to establish a strong online presence through a modern, conversion-focused website and a professionally configured digital marketing foundation. From website development to Google and Meta Business setup, we created everything needed to showcase expertise, build credibility, and support future business growth.",
    services: [
      "Website Design",
      "Website Development",
      "Personal Branding",
      "Google Business Profile Setup",
      "Meta Business Suite Setup",
      "Meta Pixel Integration",
      "Contact Form Integration",
      "Performance Optimisation"
    ],
    challenge: "S A Patel required a professional online presence to showcase services, strengthen personal branding, and make it easy for potential clients to connect. The project also required a properly configured Google and Meta ecosystem to support future digital marketing campaigns and business growth.",
    whatWeDid: "We designed and developed a premium responsive website, created a clean and modern user experience, developed dedicated service and contact pages, integrated enquiry forms for seamless lead generation, configured the Google Business Profile, set up the Meta Business Suite and business assets, installed the Meta Pixel with website tracking, and optimised website speed, performance, and mobile responsiveness.",
    resultsText: "Successfully launched a modern business website, improved online credibility and brand perception, simplified client enquiries through an optimised contact system, and established Google and Meta platforms for future marketing campaigns.",
    metrics: [
      { val: "4+", label: "Custom Website Pages", icon: FileText },
      { val: "21 Days", label: "Design to Launch", icon: Timer },
      { val: "90+", label: "Performance Score", icon: TrendingUp },
      { val: "100%", label: "Google & Meta Business Setup", icon: Target }
    ],
    samples: [
      { type: "Premium Business Website", title: "Designed and developed a responsive, modern website focused on professionalism, user experience, and enquiry generation." },
      { type: "Google Business Profile Setup", title: "Configured and optimised the business profile to improve visibility and strengthen online credibility." },
      { type: "Meta Business Setup", title: "Configured Meta Business Suite, Meta Pixel, and essential assets to prepare the business for future advertising campaigns." }
    ],
    strategySteps: [
      { title: "Website Strategy", desc: "Built a responsive personal brand website focused on showcasing services and client contact." },
      { title: "Personal Branding", desc: "Defined the online visual identity, professional layout, and content tone." },
      { title: "Google Business Setup", desc: "Configured Google Profile to secure local presence and visibility." },
      { title: "Meta Business Configuration", desc: "Integrated Facebook assets, Pixel tracking, and advertising readiness." },
      { title: "Performance Optimisation", desc: "Maximized load speeds, UI responsiveness, and overall search performance." }
    ],
    tools: [
      "WordPress",
      "Google Business Profile",
      "Meta Business Suite",
      "Meta Pixel",
      "Google Analytics",
      "Google Search Console",
      "Adobe"
    ],
    testimonial: {
      quote: "My website is exactly what I envisioned — clean, professional, and easy to navigate. I've already received multiple client enquiries through it.",
      author: "S A Patel",
      role: "Professional"
    },
    links: {
      website: "https://www.sujalapatel.com",
      instagram: "",
      facebook: ""
    }
  },
  {
    id: "dr-dhruva",
    img: dapatel,
    title: "Dr. Dhruva Patel",
    category: "Website Development",
    cat: "Healthcare & Medical · India",
    location: "India",
    industry: "Healthcare & Medical",
    duration: "18 Days Project",
    description: "A modern healthcare website designed to strengthen professional credibility, educate patients about available treatments, and simplify appointment bookings through a fast, responsive, and patient-focused digital experience.",
    services: [
      "Website Design",
      "Website Development",
      "UI/UX Design"
    ],
    challenge: "Dr. Dhruva Patel required a professional website that accurately reflected his medical expertise while making it easier for patients to learn about treatments, access important healthcare information, and schedule consultations. The objective was to build a trustworthy digital presence that enhances patient confidence and improves accessibility. Modern medical websites also benefit from clear navigation, mobile responsiveness, and patient-friendly content that supports engagement.",
    whatWeDid: "KDN Creative Solutions designed and developed a modern healthcare website with a clean user interface, responsive layouts, treatment pages, appointment enquiry forms, doctor profile, patient-focused content, and an intuitive navigation structure. The website was optimised for performance, accessibility, and mobile devices to ensure an excellent experience for every visitor.",
    resultsText: "The completed website provides a professional digital presence that builds trust with patients and showcases Dr. Dhruva Patel's expertise. Visitors can easily explore treatments, learn about the doctor, and submit consultation enquiries through a streamlined appointment process, creating a strong foundation for future digital growth.",
    metrics: [
      { val: "10+", label: "Custom Website Sections", icon: FileText },
      { val: "18 Days", label: "Design to Launch", icon: Timer },
      { val: "95+", label: "Mobile Performance Score", icon: TrendingUp },
      { val: "1", label: "Appointment Booking System", icon: Target }
    ],
    samples: [
      { type: "Homepage", title: "Designed a welcoming homepage highlighting the doctor's expertise, treatment philosophy, patient care, and consultation call-to-action." },
      { type: "Treatments & Services", title: "Developed dedicated pages showcasing available treatments, procedures, and patient information in a clear and organised format." },
      { type: "Appointment & Contact", title: "Integrated consultation enquiry forms, contact information, and appointment booking features to simplify patient communication." }
    ],
    strategySteps: [
      { title: "Healthcare Website Planning", desc: "Created a structured website focused on patient trust, accessibility, and professional branding." },
      { title: "User Experience Design", desc: "Designed a clean and intuitive interface allowing patients to quickly find treatments, doctor information, and contact details." },
      { title: "Responsive Development", desc: "Built a fully responsive website delivering a seamless experience across desktops, tablets, and smartphones." },
      { title: "SEO-Friendly Structure", desc: "Developed an organised page hierarchy and search engine-friendly architecture to support future online visibility." },
      { title: "Performance Optimisation", desc: "Optimised loading speed, mobile performance, accessibility, and overall browsing experience." }
    ],
    tools: [
      "React.js",
      "Figma",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Google Analytics",
      "Google Search Console",
      "Cloudflare"
    ],
    testimonial: {
      quote: "KDN delivered a clean, professional website that perfectly represents my practice. Patients regularly mention finding me online.",
      author: "Dr. Dhruva Patel",
      role: "Medical Practitioner"
    },
    links: {
      website: "https://drdhruva.kdncreativesolutions.com/",
      instagram: "",
      facebook: ""
    }
  },
  {
    id: "fitknee",
    img: fitbee,
    title: "Fit Knee",
    category: "Website Development",
    cat: "Fitness / Healthcare · India",
    location: "India",
    industry: "Fitness / Healthcare",
    duration: "30 Days Project",
    description: "Modern fitness and knee rehabilitation website focused on client conversion and trust-building.",
    services: ["Website Design", "Website Development", "Content Strategy"],
    challenge: "Fit Knee needed a professional website to attract clients seeking knee rehabilitation programs and build authority in a competitive wellness space.",
    whatWeDid: "Designed and developed a conversion-focused website featuring program listings, success stories, and clear booking pathways.",
    resultsText: "A high-performing fitness website that clearly communicates the program benefits and drives client enquiries.",
    metrics: [
      { val: "5 Pages", label: "Custom Layouts", icon: FileText },
      { val: "30 Days", label: "Design to Launch", icon: Timer },
      { val: "+85%", label: "Mobile Performance", icon: TrendingUp },
      { val: "1", label: "Lead Capture Form", icon: Target }
    ],
    samples: [
      { type: "Website", title: "Homepage with Program Overview" },
      { type: "Website", title: "Rehabilitation Program Listing Page" },
      { type: "Website", title: "Contact & Booking Page" }
    ],
    strategySteps: [
      { title: "Audience Research", desc: "Identified target users — people with knee pain seeking structured rehab." },
      { title: "Content Framework", desc: "Structured page content around trust, results, and clear calls to action." },
      { title: "UI Design", desc: "Created an energetic, health-focused visual identity." },
      { title: "Development", desc: "Built a fast, fully responsive website." },
      { title: "Launch", desc: "Tested and deployed with on-page SEO ready." }
    ],
    tools: ["Figma", "React", "Tailwind CSS", "Vite"],
    testimonial: {
      quote: "Our website looks incredible and has helped us get new clients consistently. KDN understood exactly what we needed.",
      author: "Fit Knee Team",
      role: "Founder"
    },
    links: {
      website: "https://fitknee.kdncreativesolutions.com/",
      instagram: "",
      facebook: ""
    }
  },
  {
    id: "school-kdncreative",
    img: school,
    title: "School Website",
    category: "Website Development",
    cat: "Education · India",
    location: "India",
    industry: "Education",
    duration: "45 Days Project",
    description: "A modern, fully responsive school website designed to streamline admissions, showcase academic excellence, and provide parents and students with an engaging digital experience through dynamic content and intuitive navigation.",
    services: [
      "Website Design",
      "React Website Development",
      "CMS Setup"
    ],
    challenge: "The school required a modern digital platform capable of effectively communicating its academic programs, admissions process, faculty, events, and achievements. The objective was to create a user-friendly website that builds trust with parents while simplifying access to essential information and enquiry processes.",
    whatWeDid: "We designed and developed a modern React-based school website featuring dynamic content sections for admissions, academics, faculty profiles, events, announcements, galleries, and contact enquiries. The website was built with responsive layouts, fast loading performance, and a scalable architecture to support future growth.",
    resultsText: "The completed platform provides a professional online presence that enhances the school's credibility and improves communication with prospective parents and students. The website offers a seamless browsing experience, streamlined admission enquiries, and a strong digital foundation for future expansion.",
    metrics: [
      { val: "8+", label: "Custom Website Pages", icon: FileText },
      { val: "45 Days", label: "Design to Launch", icon: Timer },
      { val: "95+", label: "Mobile Performance Score", icon: TrendingUp },
      { val: "1", label: "Admission Enquiry System", icon: Target }
    ],
    samples: [
      { type: "Homepage", title: "A visually engaging homepage introducing the school's vision, achievements, academic excellence, and admission call-to-action." },
      { type: "Admissions Page", title: "A dedicated admissions section providing detailed information about eligibility, application procedures, and enquiry forms." },
      { type: "Faculty & Gallery", title: "Dynamic pages showcasing faculty members, school facilities, events, student activities, and photo galleries." }
    ],
    strategySteps: [
      { title: "Requirements Gathering", desc: "Worked closely with educational requirements to identify key pages, user journeys, and content structure." },
      { title: "Information Architecture", desc: "Designed a logical navigation system allowing parents and students to easily access important information." },
      { title: "Modern UI/UX Design", desc: "Created a clean, professional educational interface focused on trust, accessibility, and ease of use." },
      { title: "React Development", desc: "Built a fast, scalable React application with reusable components and responsive layouts." },
      { title: "Deployment & Optimisation", desc: "Optimised website speed, mobile responsiveness, SEO fundamentals, and overall user experience before deployment." }
    ],
    tools: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "Figma"
    ],
    testimonial: {
      quote: "This concept project demonstrates how a modern school website can improve communication with parents, simplify admissions, and establish a strong digital presence for educational institutions.",
      author: "KDN Creative Solutions Showcase",
      role: "Testimonial (Demo Project)"
    },
    links: {
      website: "https://school.kdncreativesolutions.com/",
      instagram: "",
      facebook: ""
    }
  },
];

const projectOrder = [
  "invoice-flow-crm",
  "aht-homes",
  "blaze-driving-school",
  "deep-one",
  "bharat-docs",
  "act-roadside-mechanics",
  "kaya-driving-school",
  "samvaad-care",
  "astrorudrax",
  "jims-flooring",
  "kiddos-style",
  "patel-traders",
];

const items = [...rawItems].sort((a, b) => {
  const indexA = projectOrder.indexOf(a.id);
  const indexB = projectOrder.indexOf(b.id);
  if (indexA !== -1 && indexB !== -1) return indexA - indexB;
  if (indexA !== -1) return -1;
  if (indexB !== -1) return 1;
  return 0;
});

const filterTags = [
  "All",
  "Digital Marketing",
  "Website Development",
  "CRM or ERP Development",
  "E-commerce"
];

function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<typeof items[number] | null>(null);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; title: string; alt: string } | null>(null);

  // Sync state with hash on mount/hashchange
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith("#project-")) {
        const id = hash.replace("#project-", "");
        const found = items.find((p) => p.id === id);
        if (found) {
          setSelectedProject(found);
          window.scrollTo(0, 0);
        } else {
          setSelectedProject(null);
        }
      } else {
        setSelectedProject(null);
      }
    };
    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  // Sync document title and meta description with selected project
  useEffect(() => {
    const defaultTitle = "Portfolio — KDN Creative Solutions";
    const defaultDesc = "Selected work from KDN Creative Solutions — websites, brands, and marketing campaigns for ambitious businesses.";
    const seo = (selectedProject as { seo?: { title: string; description: string } } | null)?.seo;
    document.title = seo?.title ?? (selectedProject ? `${selectedProject.title} — Portfolio | KDN Creative Solutions` : defaultTitle);
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", seo?.description ?? defaultDesc);
    }
  }, [selectedProject]);

  const openProject = (project: typeof items[number]) => {
    window.location.hash = `project-${project.id}`;
    setSelectedProject(project);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeProject = () => {
    window.location.hash = "";
    setSelectedProject(null);
  };

  const filteredItems = items.filter((item) => {
    if (activeFilter === "All") return true;
    const itemCategories = "categories" in item && Array.isArray(item.categories) ? item.categories : [item.category];
    return itemCategories.includes(activeFilter);
  });

  // Take up to 5 related projects excluding the selected one
  const relatedProjects = items
    .filter((item) => item.id !== selectedProject?.id)
    .slice(0, 5);

  return (
    <div className="overflow-x-hidden">
      {selectedProject ? (
        <div className="bg-surface-muted min-h-screen pb-16">
          {/* Hero Details Section */}
          <section className="mx-auto max-w-7xl px-6 pt-10 sm:pt-16 pb-8 sm:px-8">
            {/* Back Button */}
            <div>
              <button
                onClick={closeProject}
                className="group inline-flex items-center gap-2 text-ink-soft hover:text-brand font-semibold text-sm transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                Back to Portfolio
              </button>
            </div>

            <div className="grid gap-12 lg:grid-cols-12 lg:gap-8 items-center mt-6">
              {/* Left Details Info */}
              <FadeIn className="lg:col-span-7 space-y-6" yOffset={30} duration={0.8}>
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft border border-brand/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-brand">
                    {selectedProject.category}
                  </span>
                  <h1 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl text-ink">
                    {selectedProject.title}
                  </h1>
                  <p className="mt-4 text-lg sm:text-xl text-ink-soft leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                {/* Metadata Line */}
                <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-ink-soft border-y py-4 border-slate-200">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-brand" />
                    <span>{selectedProject.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-brand" />
                    <span>{selectedProject.industry}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-brand" />
                    <span>{selectedProject.duration}</span>
                  </div>
                </div>

                {/* Services Provided */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-ink-soft">SERVICES PROVIDED</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedProject.services.map((srv) => (
                      <span key={srv} className="rounded-full bg-white border px-4 py-1.5 text-xs font-semibold text-ink shadow-sm">
                        {srv}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Live Connections Buttons */}
                <div className="flex flex-wrap gap-3 pt-2">
                  {selectedProject.links.website && (
                    <a
                      href={selectedProject.links.website}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-white hover:bg-brand cursor-pointer shadow-sm hover:shadow-md transition-colors"
                    >
                      <Globe className="h-4 w-4" />
                      Website
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  )}
                  {selectedProject.links.instagram && (
                    <a
                      href={selectedProject.links.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-white hover:bg-brand cursor-pointer shadow-sm hover:shadow-md transition-colors"
                    >
                      <Instagram className="h-4 w-4" />
                      Instagram
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  )}
                  {selectedProject.links.facebook && (
                    <a
                      href={selectedProject.links.facebook}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-white hover:bg-brand cursor-pointer shadow-sm hover:shadow-md transition-colors"
                    >
                      <Facebook className="h-4 w-4" />
                      Facebook
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  )}
                  {"cta" in selectedProject && selectedProject.cta && (
                    <a
                      href={selectedProject.cta.href}
                      className="group inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-xs font-semibold text-white hover:bg-brand-hover cursor-pointer shadow-sm hover:shadow-md transition-colors"
                    >
                      {selectedProject.cta.label}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  )}
                </div>
              </FadeIn>

              {/* Right Mockup Stack */}
              <FadeIn className="lg:col-span-5 relative mt-8 lg:mt-0 flex justify-center" delay={0.2} duration={0.8} yOffset={40}>
                <div className="relative h-[280px] sm:h-[360px] w-full max-w-[480px] flex items-center justify-center">
                  <img src={selectedProject.img} alt={selectedProject.title} className="h-full w-full object-cover rounded-lg" />
                </div>
              </FadeIn>
            </div>
          </section>

          {/* Purple Metrics Bar */}
          <section className="mx-auto max-w-7xl px-6 pb-12 sm:px-8">
            <FadeIn yOffset={30}>
              <div className="rounded-[2rem] bg-gradient-brand p-5 sm:p-8 text-white shadow-brand">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 items-center">
                  {selectedProject.metrics.map((m, index) => {
                    const Icon = m.icon;
                    return (
                      <div key={index} className="flex items-center gap-3.5 sm:gap-4">
                        <div className="grid h-11 w-11 sm:h-12 sm:w-12 place-items-center rounded-xl bg-white/10 text-white shrink-0">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-white leading-none truncate">
                            {m.val}
                          </div>
                          <div className="mt-1 text-[10px] sm:text-xxs font-bold uppercase tracking-wider text-white/70 leading-snug break-words">
                            {m.label}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </FadeIn>
          </section>

          {/* Challenge / Action / Results 3 Cards Grid */}
          <section className="mx-auto max-w-7xl px-6 pb-12 sm:px-8">
            <div className="grid gap-6 md:grid-cols-3">
              {/* Challenge */}
              <FadeIn>
                <div className="rounded-3xl border border-red-100 bg-red-50/20 p-6 sm:p-8 h-full">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-100 text-red-700">
                    <AlertCircle className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-ink">Challenge</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{selectedProject.challenge}</p>
                </div>
              </FadeIn>

              {/* What We Did */}
              <FadeIn delay={0.1}>
                <div className="rounded-3xl border border-brand/20 bg-brand-soft/20 p-6 sm:p-8 h-full">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <CheckCircle className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-ink">What We Did</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{selectedProject.whatWeDid}</p>
                </div>
              </FadeIn>

              {/* Results */}
              <FadeIn delay={0.2}>
                <div className="rounded-3xl border border-emerald-100 bg-emerald-50/20 p-6 sm:p-8 h-full">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <Lightbulb className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-ink">Results</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{selectedProject.resultsText}</p>
                </div>
              </FadeIn>
            </div>
          </section>

          {/* Project Deliverables / Samples */}
          <section className="mx-auto max-w-7xl px-6 pb-16 sm:px-8">
            <FadeIn>
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand">
                  <Sparkles className="h-4 w-4" /> Project Deliverables
                </div>
                <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                  Project Deliverables
                </h2>
                <p className="mt-4 text-ink-soft text-sm sm:text-base leading-relaxed">
                  A comprehensive suite of digital solutions delivered to build {selectedProject.title}'s strong online presence and drive measurable results.
                </p>
              </div>
            </FadeIn>

            <FadeInStagger className="grid gap-6 md:grid-cols-3 mt-10">
              {selectedProject.samples.map((sample, index) => {
                const config = getSampleConfig(sample.type, sample.title);
                const IconComponent = config.icon;
                const TagIconComponent = config.tagIcon;
                const features = ("features" in sample && Array.isArray(sample.features)) ? sample.features : config.features;
                const tagLabel = ("tag" in sample && typeof sample.tag === "string") ? sample.tag : config.tag;

                return (
                  <FadeIn key={index}>
                    <div className={`group flex flex-col justify-between rounded-[2rem] border bg-white p-6 sm:p-8 shadow-soft transition-all duration-300 hover:shadow-md ${config.cardBorder} h-full`}>
                      <div>
                        {/* Header Row: Icon & Title */}
                        <div className="flex items-center gap-4">
                          <div className={`grid h-12 w-12 place-items-center rounded-2xl ${config.iconBg}`}>
                            <IconComponent className="h-5 w-5 stroke-[2]" />
                          </div>
                          <h4 className="font-display text-lg font-bold text-ink leading-tight">
                            {sample.type}
                          </h4>
                        </div>

                        {/* Description */}
                        <p className="mt-4 text-sm leading-relaxed text-ink-soft min-h-[40px]">
                          {sample.title}
                        </p>

                        {/* Checklist items */}
                        <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 mt-5 pt-5 border-t border-slate-100">
                          {features.map((feat) => (
                            <div key={feat} className="flex items-center gap-1.5 text-xs text-ink-soft">
                              <CheckCircle className={`h-3.5 w-3.5 shrink-0 ${config.color === "purple" ? "text-purple-600" :
                                  config.color === "orange" ? "text-orange-600" :
                                    config.color === "emerald" ? "text-emerald-600" :
                                      config.color === "blue" ? "text-blue-600" :
                                        config.color === "indigo" ? "text-indigo-600" :
                                          config.color === "cyan" ? "text-cyan-600" : "text-brand"
                                }`} />
                              <span className="truncate">{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Tag Badge at bottom */}
                      <div className="mt-6 flex">
                        <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider ${config.tagBg}`}>
                          <TagIconComponent className="h-3.5 w-3.5" />
                          {tagLabel}
                        </span>
                      </div>
                    </div>
                  </FadeIn>
                );
              })}
            </FadeInStagger>
          </section>

          {/* Dashboard & Product Showcase (Multi-Image Gallery) */}
          {"gallery" in selectedProject && Array.isArray(selectedProject.gallery) && selectedProject.gallery.length > 0 && (
            <section className="mx-auto max-w-7xl px-6 pb-16 sm:px-8">
              <FadeIn>
                <div className="max-w-3xl">
                  <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand">
                    <LayoutGrid className="h-4 w-4" /> Product Showcase
                  </div>
                  <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                    Dashboard &amp; Screens
                  </h2>
                  {"galleryCaption" in selectedProject && selectedProject.galleryCaption && (
                    <p className="mt-4 text-ink-soft text-sm sm:text-base leading-relaxed">
                      {selectedProject.galleryCaption}
                    </p>
                  )}
                </div>
              </FadeIn>

              <FadeInStagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-10">
                {selectedProject.gallery.map((shot, idx) => (
                  <FadeIn key={idx} className="min-w-0">
                    <button
                      type="button"
                      onClick={() => setLightboxImage(shot)}
                      className="group text-left w-full min-w-0 overflow-hidden rounded-3xl border bg-white p-3 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-md cursor-pointer"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-slate-50">
                        <img
                          src={shot.src}
                          alt={shot.alt}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <div className="px-2 pt-3 pb-1 flex items-center justify-between gap-2 min-w-0">
                        <p className="font-display text-sm font-bold text-ink truncate group-hover:text-brand transition-colors">
                          {shot.title}
                        </p>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-soft group-hover:text-brand transition-colors" />
                      </div>
                    </button>
                  </FadeIn>
                ))}
              </FadeInStagger>
            </section>
          )}

          {/* Strategy Highlights & Client Testimonials Column Block */}
          <section className="mx-auto max-w-7xl px-6 pb-16 sm:px-8">
            <div className="grid gap-8 lg:grid-cols-12 items-start">
              {/* Strategy Timeline */}
              <FadeIn className="lg:col-span-7 rounded-3xl border bg-white p-6 sm:p-8 shadow-soft">
                <h3 className="font-display text-xl font-bold text-ink">Strategy Highlights</h3>

                <div className="mt-8 relative pl-6 border-l-2 border-slate-100 space-y-8">
                  {selectedProject.strategySteps.map((step, index) => (
                    <div key={index} className="relative">
                      {/* Indicator dot */}
                      <span className="absolute -left-[31px] top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-brand ring-4 ring-white shrink-0" />
                      <div>
                        <h4 className="font-display text-base font-bold text-ink">{step.title}</h4>
                        <p className="mt-1 text-sm text-ink-soft leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </FadeIn>

              {/* Tools & Testimonial */}
              <div className="lg:col-span-5 space-y-6">
                {/* Tools */}
                <FadeIn>
                  <div className="rounded-3xl border bg-white p-6 shadow-soft space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-ink-soft">Tools & Platforms</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tools.map((t) => (
                        <span key={t} className="rounded-full bg-slate-50 border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-ink">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </FadeIn>

                {/* Testimonial */}
                <FadeIn delay={0.15}>
                  <div className="rounded-[2.2rem] border bg-gradient-to-b from-slate-50 to-slate-100/50 p-6 sm:p-8 shadow-soft flex flex-col justify-between">
                    <div className="space-y-4">
                      <span className="font-display text-7xl font-bold text-brand/10 leading-none select-none block -mt-4">“</span>
                      <p className="text-sm font-semibold text-ink leading-relaxed -mt-6">
                        {selectedProject.testimonial.quote}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center gap-3 pt-4 border-t border-slate-200">
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-brand font-display text-xs font-bold text-white shadow-sm">
                        {selectedProject.testimonial.author.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-xs text-ink leading-tight">{selectedProject.testimonial.author}</p>
                        <p className="text-[10px] text-ink-soft leading-none mt-1">{selectedProject.testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              </div>
            </div>
          </section>

          {/* More Projects Section */}
          <section className="mx-auto max-w-7xl px-6 pb-12 sm:px-8 border-t pt-16">
            <FadeIn>
              <div className="flex items-center justify-between gap-4 mb-8">
                <h3 className="font-display text-2xl font-bold text-ink">More Projects You Might Like</h3>
                <button
                  onClick={closeProject}
                  className="text-xs font-bold text-brand hover:text-brand-hover flex items-center gap-1 transition-colors shrink-0 whitespace-nowrap cursor-pointer"
                >
                  View all projects <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </FadeIn>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {relatedProjects.map((p, index) => (
                <FadeIn key={p.id} delay={index * 0.05} className="min-w-0">
                  <button
                    onClick={() => openProject(p)}
                    className="group block text-left bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-soft transition-all hover:-translate-y-1 hover:shadow-md cursor-pointer w-full min-w-0"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-slate-50">
                      <img
                        src={p.img}
                        alt={p.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4 space-y-1 min-w-0">
                      <h4 className="font-display text-sm font-bold text-ink truncate group-hover:text-brand transition-colors">
                        {p.title}
                      </h4>
                      <p className="text-[10px] font-semibold text-ink-soft truncate">
                        {p.industry}
                      </p>
                    </div>
                  </button>
                </FadeIn>
              ))}
            </div>
          </section>

          {/* Banner Let's Talk CTA */}
          <section className="mx-auto max-w-7xl px-6 pt-8 sm:px-8">
            <FadeIn>
              <div className="relative overflow-hidden rounded-[2.5rem] bg-ink p-10 text-white sm:p-14 shadow-brand">
                <div aria-hidden className="absolute inset-0 opacity-40">
                  <div className="absolute -left-20 -top-20 h-80 w-80 bg-gradient-brand blur-3xl" />
                  <div className="absolute -right-24 -bottom-24 h-80 w-80 bg-gradient-brand blur-3xl" />
                </div>
                <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-brand">HAVE A SIMILAR PROJECT IN MIND?</p>
                    <h2 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-4xl text-white">
                      Let's create something <span className="text-gradient-brand">amazing</span> together.
                    </h2>
                  </div>
                  <a
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-ink shadow-sm hover:scale-[1.02] transition-transform shrink-0"
                  >
                    Start your project
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </FadeIn>
          </section>
        </div>
      ) : (
        <>
          {/* Hero Section */}
          <section className="mx-auto max-w-7xl px-6 pt-10 pb-16 sm:px-8 sm:pt-10">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-8 items-center">
              <FadeIn className="lg:col-span-7 space-y-6" yOffset={40} duration={0.8}>
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft border border-brand/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-brand mb-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand animate-ping" /> Portfolio
                  </span>
                  <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7.5xl text-ink">
                    Work we're <span className="relative inline-block text-brand"> proud <span className="absolute left-0 bottom-2 h-2.5 w-full bg-brand/10 -z-10 rounded-full" />
                    </span> of.
                  </h1>
                  <p className="my-3 max-w-xl text-lg leading-relaxed text-ink-soft">
                    A selection of recent launches across web design, brand identity,
                    e-commerce, and performance marketing.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 pt-2 w-full">
                    <div className="flex items-center gap-3 rounded-2xl border bg-white p-3.5 shadow-sm transition-all hover:shadow-md hover:border-brand/20 w-full sm:w-auto">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                        <Sparkles className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-ink">25+</div>
                        <div className="text-xs text-ink-soft">Projects Delivered</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl border bg-white p-3.5 shadow-sm transition-all hover:shadow-md hover:border-brand/20 w-full sm:w-auto">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                        <Users className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-ink">20+</div>
                        <div className="text-xs text-ink-soft">Happy Clients</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl border bg-white p-3.5 shadow-sm transition-all hover:shadow-md hover:border-brand/20 w-full sm:w-auto">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                        <Trophy className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-ink">8+</div>
                        <div className="text-xs text-ink-soft">Industries Served</div>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>

              <FadeIn className="lg:col-span-5 relative mt-8 lg:mt-0 flex justify-center" yOffset={40} delay={0.2} duration={0.8}>
                <div className="relative w-full max-w-[700px] flex items-center justify-center">
                  <img
                    src={workHero}
                    alt="KDN Portfolio Overview"
                    className="w-full h-auto object-contain"
                  />
                </div>
              </FadeIn>
            </div>
          </section>

          {/* Filter Section */}
          <section className="mx-auto max-w-7xl px-6 pb-12 sm:px-8">
            <FadeIn>
              <div className="flex flex-wrap gap-2.5 items-center justify-start border-b pb-8">
                {filterTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setActiveFilter(tag)}
                    className={`rounded-full px-5 py-2.5 text-sm font-semibold tracking-tight transition-all duration-200 border cursor-pointer ${activeFilter === tag
                      ? "bg-brand text-white border-brand shadow-md"
                      : "bg-white text-ink border-slate-200 hover:border-brand/40 hover:bg-slate-50"
                      }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </FadeIn>
          </section>

          {/* Project Showcase Section */}
          <section className="mx-auto max-w-7xl px-6 pb-24 sm:px-8">
            <div className="grid gap-8">
              {filteredItems.map((p, i) => (
                <FadeIn key={p.title} xOffset={i % 2 === 0 ? -60 : 60} yOffset={0} duration={0.8} viewPortMargin="-80px">
                  <article
                    className={`group grid items-center gap-8 rounded-[2rem] border bg-white p-4 shadow-soft transition-all hover:-translate-y-1 sm:p-6 lg:grid-cols-2 ${i % 2 ? "lg:[direction:rtl]" : ""
                      }`}
                  >
                    <div className="overflow-hidden rounded-3xl [direction:ltr]">
                      <img
                        src={p.img}
                        alt={p.title}
                        loading="lazy"
                        width={1200}
                        height={900}
                        className="aspect-[4/3] w-full object-cover transition-transform duration-[900ms] group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4 [direction:ltr] sm:p-8">
                      <p className="text-xs font-semibold uppercase tracking-widest text-brand">{p.cat}</p>
                      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl text-ink">
                        {p.title}
                      </h2>
                      <p className="mt-4 text-ink-soft">
                        {p.challenge}
                      </p>
                      <button
                        onClick={() => openProject(p)}
                        className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white hover:bg-brand cursor-pointer shadow-sm hover:shadow-md"
                      >
                        View case study <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </div>
                  </article>
                </FadeIn>
              ))}
              {filteredItems.length === 0 && (
                <div className="text-center py-20">
                  <p className="text-ink-soft text-lg">No projects match the selected category yet.</p>
                </div>
              )}
            </div>
          </section>
        </>
      )}

      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 backdrop-blur-sm p-4 sm:p-8"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-5xl w-full rounded-3xl bg-white p-3 sm:p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close preview"
              onClick={() => setLightboxImage(null)}
              className="absolute -top-3 -right-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-ink text-white shadow-md hover:bg-brand transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              className="w-full max-h-[78vh] object-contain rounded-2xl bg-slate-50"
            />
            <p className="mt-3 px-2 font-display text-sm font-bold text-ink">
              {lightboxImage.title}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
