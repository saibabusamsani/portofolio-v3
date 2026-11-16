import type { Project } from "../types";

// Add `image: "/projects/reach.png"` (file in /public/projects) to show a screenshot.
export const projects: Project[] = [
  {
    name: "REACH",
    tag: "Rapid Emergency Attentive Care Hotline",
    description: "Healthcare IoT app for patient monitoring and real-time virtual consultations.",
    highlights: [
      "Patient registration, medical camps, vitals monitoring and doctor consultations in React Native.",
      "BLE integration for ECG, SpO2, glucose, blood pressure, temperature, height and weight.",
      "Java Native Modules, offline SQLite sync and WebRTC video pipelines.",
      "QR patient lookup, facial recognition verification, document scanning and payments.",
    ],
    stack: ["React Native", "TypeScript", "Java", "BLE", "WebRTC", "SQLite"],
    links: [{ label: "Google Play Store", href: "#" }],
  },
  {
    name: "Loan Management Solution",
    tag: "100K+ downloads",
    description: "Fintech app that gives SHG women a simple digital loan application and repayment flow.",
    highlights: [
      "Core features shipped in a production app with 100K+ downloads.",
      "GPS-based field verification with geo-tagged photo capture.",
      "Multi-level loan approval workflows and Razorpay EMI payments.",
    ],
    stack: ["React Native", "TypeScript", "Razorpay", "GPS", "REST APIs"],
    links: [{ label: "Google Play Store", href: "#" }],
  },
  {
    name: "Employee & Employer Healthcare App",
    tag: "Android + iOS",
    description: "Cross-platform app for accessing medical certificates and employee health records.",
    highlights: [
      "REST API integration to retrieve, cache and display certificates and patient vitals.",
      "Custom Android and iOS Native Modules for PDF merging and document processing.",
    ],
    stack: ["React Native", "Kotlin", "Swift", "REST APIs", "Native Modules"],
    links: [{ label: "Play Store", href: "#" }, { label: "App Store", href: "#" }],
  },
];
