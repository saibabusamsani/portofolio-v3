import type { Education, Experience } from "../types";

export const experiences: Experience[] = [
  {
    role: "Mobile Application Developer",
    company: "Leadwinner Corp Pvt Ltd",
    location: "Hyderabad",
    period: "Feb 2025 - Present",
    points: [
      "Build React Native apps for healthcare and enterprise using TypeScript, Redux Toolkit, RTK Query and REST APIs.",
      "Develop Android Native Modules in Java for medical device SDKs; Turbo Modules with Kotlin, Swift and Objective-C.",
      "Built offline-first workflows with SQLite and device-to-device sync for low-connectivity medical camps.",
      "Implemented doctor-patient video consultations with WebRTC and Socket.IO, including signaling and reconnection.",
      "Maintain Android/iOS build configs, Azure DevOps pipelines and Play Store / App Store releases.",
    ],
  },
  {
    role: "React Developer Intern",
    company: "Appit Software Solutions",
    location: "Hyderabad",
    period: "May 2024 - Nov 2024",
    points: [
      "Built responsive React.js interfaces with Material UI and reusable components.",
      "Integrated REST APIs, improved component rendering and collaborated using Git.",
    ],
  },
];

export const education: Education[] = [
  { degree: "B.Tech, Computer Science and Engineering", school: "Acharya Nagarjuna University", period: "Aug 2019 - May 2023", note: "CGPA 7.36 / 10" },
  { degree: "Java Full Stack Certification", school: "JSPYDER, Hyderabad", period: "Jun 2023 - Mar 2024", note: "Certification" },
];
