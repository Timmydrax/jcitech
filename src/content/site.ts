/**
 * Single source of truth for site copy.
 * Anything with `placeholder: true` (or listed under PLACEHOLDERS in the README)
 * was NOT confirmed from the live site and must be replaced with approved content.
 */

export const site = {
  name: "JCITech Platform",
  tagline: "Innovating the Future",
  url: "https://jcitechplatform.com",
  // Confirmed: from the live site's meta description.
  description:
    "We deliver technology solutions that transform businesses and drive digital innovation, building scalable, secure and intelligent systems that move your organisation forward.",
  contact: {
    email: "info@jcitechplatform.com", // PLACEHOLDER: confirm
    phone: "", // PLACEHOLDER: add when known; hidden while empty
    address: "", // PLACEHOLDER: add when known; hidden while empty
  },
  social: [] as { label: string; href: string }[], // PLACEHOLDER: add real profiles
};

export const nav = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Contact", to: "/contact" },
];

export type Service = {
  slug: string;
  title: string;
  summary: string;
  detail: string;
  offers: string[];
  placeholder: true; // service list derived from site keywords, copy is a draft
};

export const services: Service[] = [
  {
    slug: "custom-software",
    title: "Custom software",
    summary: "Applications built around how your organisation actually works.",
    detail:
      "We design and build software for the processes that off-the-shelf tools don't cover, with a focus on systems that can grow with the business.",
    offers: ["Requirements and architecture", "Internal tools and platforms", "Integrations with existing systems", "Ongoing maintenance"],
    placeholder: true,
  },
  {
    slug: "web-and-mobile",
    title: "Web and mobile development",
    summary: "Fast, accessible websites and apps for the devices your users have.",
    detail:
      "From company websites to customer-facing apps, we build responsive interfaces that are easy to use and easy to maintain.",
    offers: ["Websites and web apps", "Mobile applications", "E-commerce", "Performance and accessibility"],
    placeholder: true,
  },
  {
    slug: "cloud",
    title: "Cloud solutions",
    summary: "Infrastructure that is reliable, cost-aware and ready to scale.",
    detail:
      "We help you move to, and run on, the cloud with sensible architecture, deployment pipelines and monitoring.",
    offers: ["Cloud migration", "Deployment automation", "Monitoring and reliability", "Cost review"],
    placeholder: true,
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    summary: "Practical protection for your systems, data and people.",
    detail:
      "Security built into how systems are designed and operated, rather than added at the end.",
    offers: ["Security assessments", "Access and identity controls", "Secure development practices", "Incident readiness"],
    placeholder: true,
  },
  {
    slug: "data-and-ai",
    title: "Data analytics and AI",
    summary: "Turn the data you already hold into decisions you can act on.",
    detail:
      "We help you collect, structure and analyse data, and apply AI where it solves a real problem.",
    offers: ["Dashboards and reporting", "Data pipelines", "AI-assisted workflows", "Proof-of-concept builds"],
    placeholder: true,
  },
  {
    slug: "it-consulting",
    title: "IT consulting",
    summary: "Independent advice on technology strategy and delivery.",
    detail:
      "We review your current setup, identify what to fix first and help you plan a realistic roadmap.",
    offers: ["Technology assessments", "Roadmaps and budgeting", "Vendor and tool selection", "Project oversight"],
    placeholder: true,
  },
];

// PLACEHOLDER: draft positioning derived from "scalable, secure and intelligent". Replace with approved copy.
export const qualities = [
  { title: "Scalable", body: "Systems designed so growth in users, data and teams doesn't mean a rebuild." },
  { title: "Secure", body: "Security considered from the first design decision through to day-to-day operation." },
  { title: "Intelligent", body: "Automation and analytics applied where they save time or improve decisions." },
];

export const reasons = [
  { title: "Built to grow", body: "Architecture chosen for where your organisation is heading, not only where it is today." },
  { title: "Secure by default", body: "Access control, data handling and deployment practices are part of every build." },
  { title: "Plain communication", body: "Clear scope, clear updates and documentation your own team can use." },
  { title: "Maintainable code", body: "Clean, documented code so you are never locked in to us." },
];
