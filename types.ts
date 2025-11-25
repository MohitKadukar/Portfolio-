export interface NavItem {
  label: string;
  href: string;
}

export interface CaseStudy {
  id: number;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  link: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
}