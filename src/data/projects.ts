import type { Project } from "../types";

export const projects: Project[] = [
  {
    name: "REACH",
    image: "/projects/reach.png",
    tag: "Rapid Emergency Attentive Care Hotline",
    description: "Healthcare IoT app for patient monitoring and real-time virtual consultations.",
    highlights: [
      "Patient registration, medical camps, vitals monitoring and doctor consultations in React Native.",
      "BLE integration for ECG, SpO2, glucose, blood pressure, temperature, height and weight.",
      "Java Native Modules, offline SQLite sync and WebRTC video pipelines.",
      "QR patient lookup, facial recognition verification, document scanning and payments.",
    ],
    stack: ["React Native", "TypeScript", "Java", "BLE", "WebRTC", "SQLite"],
    links: [{ label: "Google Play Store", href: "https://play.google.com/store/apps/details?id=com.lwc.reach" }],
  },
  {
    name: "Loan Management Solution",
    image: "/projects/loan.png",
    tag: "100K+ downloads",
    description: "Fintech app that gives SHG women a simple digital loan application and repayment flow.",
    highlights: [
      "Core features shipped in a production app with 100K+ downloads.",
      "GPS-based field verification with geo-tagged photo capture.",
      "Multi-level loan approval workflows and Razorpay EMI payments.",
    ],
    stack: ["React Native", "TypeScript", "Razorpay", "GPS", "REST APIs"],
    links: [{ label: "Google Play Store", href: "https://play.google.com/store/apps/details?id=com.lwc.jeevika" }],
  },
  {
    name: "Employee & Employer Healthcare App",
    image: "/projects/reach.png",
    tag: "Android + iOS",
    description: "Cross-platform app for accessing medical certificates and employee health records.",
    highlights: [
      "REST API integration to retrieve, cache and display certificates and patient vitals.",
      "Custom Android and iOS Native Modules for PDF merging and document processing.",
    ],
    stack: ["React Native", "Kotlin", "Swift", "REST APIs", "Native Modules"],
    links: [{ label: "Play Store", href: "https://play.google.com/store/apps/details?id=com.lwc.reachcamp" }, { label: "App Store", href: "https://apps.apple.com/in/app/reach-ai-health-metrics/id6753803138" }],
  },
];
