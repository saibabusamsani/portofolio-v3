import type { NavItem, Profile } from "../types";

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
];

export const profile: Profile = {
  name: "Samsani Saibabu",
  initials: "SS",
  title: "Mobile Application Developer",
  roles: ["React Native Developer", "Mobile App Developer", "Android Native Module Dev"],
  summary:
    "React Native developer with 2+ years of combined professional and internship experience building Android and iOS apps for healthcare and enterprise use cases. Strong in TypeScript, Redux Toolkit and PostgreSQL, with hands-on work in BLE integrations, Android Native Modules, WebRTC, offline-first sync and CI/CD.",
  location: "Hyderabad, Telangana, India",
  email: "saibabusamsani2001@gmail.com",
  stats: [
    { value: 2, suffix: "+", label: "Years experience" },
    { value: 100, suffix: "K+", label: "App downloads" },
    { value: 3, suffix: "", label: "Store-published apps" },
  ],
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/samsani-sai-babu/", icon: "linkedin" },
    { label: "GitHub", href: "https://github.com/saibabusamsani", icon: "github" },
    { label: "LeetCode", href: "https://leetcode.com/", icon: "leetcode" }, // TODO: add your LeetCode URL
    { label: "Email", href: "mailto:saibabusamsani2001@gmail.com", icon: "mail" },
  ],
};
