import type { SkillGroup } from "../types";

export const skillGroups: SkillGroup[] = [
  { title: "Mobile", icon: "smartphone", items: ["React Native", "Android (Java)", "Native Modules", "Turbo Modules", "Jetpack Compose", "MVVM", "Kotlin", "Swift", "Objective-C"] },
  { title: "Languages & Web", icon: "code", items: ["TypeScript", "JavaScript", "Java", "SQL", "React.js", "HTML5", "CSS3"] },
  { title: "Backend & Databases", icon: "database", items: ["REST APIs", "PostgreSQL", "SQLite", "Room Database", "Spring Boot"] },
  { title: "State & Real-Time", icon: "radio", items: ["Redux Toolkit", "RTK Query", "WebRTC", "Socket.IO", "Firebase Cloud Messaging"] },
  { title: "Hardware & Tools", icon: "wrench", items: ["BLE", "Medical Device SDKs", "Git", "Azure DevOps", "CI/CD", "Android Studio", "Xcode"] },
];

/** Shown in the scrolling strip under the heading */
export const marqueeSkills = ["React Native", "TypeScript", "Redux Toolkit", "WebRTC", "BLE", "Java", "SQLite", "PostgreSQL", "Azure DevOps", "Firebase"];
