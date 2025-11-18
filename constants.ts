import { NavItem, ResearchItem, Skill, TimelineItem } from "./types";

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Projects", href: "#research" },
  { label: "Contact", href: "#contact" },
];

export const TIMELINE_DATA: TimelineItem[] = [
  {
    id: 1,
    year: "Present",
    title: "Medical Student",
    institution: "Gulf Medical University",
    description: "Pursuing a career in medicine with a focus on academic excellence. Preparing for medical licensure in Germany while mastering core medical sciences.",
    iconType: "education",
  },
  {
    id: 2,
    year: "2023",
    title: "RISE Global Winner",
    institution: "Schmidt Futures & Rhodes Trust",
    description: "Recognized as a Global Winner in the RISE program. Developed a technological solution to assist Alzheimer's patients, demonstrating innovation in healthcare.",
    iconType: "award",
  },
  {
    id: 3,
    year: "Ongoing",
    title: "Content Creator - 'متفرد'",
    institution: "YouTube Education",
    description: "Founder of 'متفرد' (Unique). Producing high-quality educational content, structured academic notes, and presentations to help peers understand complex topics.",
    iconType: "work",
  },
  {
    id: 4,
    year: "2022",
    title: "Pre-Medical Preparation",
    institution: "Academic Foundation",
    description: "Intensive study of Organic Chemistry, Biology, Mathematics, and Statistics, laying a rigorous foundation for medical school admission.",
    iconType: "education",
  },
];

export const RESEARCH_DATA: ResearchItem[] = [
  {
    id: 1,
    title: "Alzheimer's Patient Assistant",
    journal: "RISE Project",
    date: "Tech Innovation",
    abstract: "Created a specialized application designed to aid Alzheimer's patients in their daily lives, featuring memory support and safety monitoring tools.",
    tags: ["HealthTech", "Alzheimer's", "App Dev"],
    link: "#",
  },
  {
    id: 2,
    title: "Educational Content Platform",
    journal: "Channel: متفرد",
    date: "Ongoing",
    abstract: "A dedicated educational initiative providing visual learning aids, PPTs, and comprehensive notes to medical and science students.",
    tags: ["Education", "Content Creation", "YouTube"],
    link: "#",
  },
  {
    id: 3,
    title: "Community Volunteering",
    journal: "Social Impact",
    date: "Various",
    abstract: "Active involvement in volunteering initiatives, focusing on community health awareness and support for vulnerable populations.",
    tags: ["Volunteering", "Public Service"],
    link: "#",
  },
];

export const SKILLS_DATA: Skill[] = [
  { name: "Medical Sciences", level: 85, category: "Clinical" },
  { name: "English (IELTS/Writing)", level: 90, category: "Soft Skills" },
  { name: "German Language", level: 60, category: "Soft Skills" },
  { name: "Educational Content Creation", level: 95, category: "Technical" },
  { name: "Presentation Design", level: 85, category: "Technical" },
];