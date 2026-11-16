export interface NavItem { label: string; href: string }
export interface SocialLink { label: string; href: string; icon: "linkedin" | "github" | "leetcode" | "mail" }
export interface Stat { value: number; suffix: string; label: string }
export interface Profile {
  name: string; initials: string; title: string; roles: string[]; summary: string;
  location: string; email: string; stats: Stat[]; socials: SocialLink[];
}
export interface SkillGroup { title: string; icon: "smartphone" | "code" | "database" | "radio" | "wrench"; items: string[] }
export interface Experience {
  role: string; company: string; location: string; period: string; points: string[];
}
export interface Project {
  name: string; tag: string; description: string; highlights: string[];
  stack: string[]; links?: { label: string; href: string }[]; image?: string;
}
export interface Education { degree: string; school: string; period: string; note: string }
