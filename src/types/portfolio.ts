export interface SkillCategory {
  title: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "Full-Stack" | "Frontend" | "Mobile";
  description: string;
  highlights: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string; // اختياري لو لسه مرفعتش المشروع
  featured?: boolean;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  grade: string;
  graduationProject: {
    title: string;
    grade: string;
    details: string[];
  };
}

export interface PortfolioData {
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  summary: string;
  skills: SkillCategory[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem;
}