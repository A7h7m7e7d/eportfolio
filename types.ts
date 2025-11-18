export interface NavItem {
  label: string;
  href: string;
}

export interface TimelineItem {
  id: number;
  year: string;
  title: string;
  institution: string;
  description: string;
  iconType: 'education' | 'work' | 'award';
}

export interface ResearchItem {
  id: number;
  title: string;
  journal?: string;
  date: string;
  abstract: string;
  tags: string[];
  link?: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'Clinical' | 'Technical' | 'Soft Skills';
}