
import { BriefcaseBusiness, Layers, Globe } from "lucide-react";

// --- PROJECT DATA ---
export const projects = [
  {
    id: 1,
    title: "Blood4U",
    category: "Full Stack",
    subtitle: "Blood Donor Connection Platform",
    description:
      "A web application created to help connect people looking for blood donors with potential donors. This project helped me practice application development and build a solution around a real-world problem.",
    problem:
      "Finding a suitable blood donor when someone needs help can be challenging. Blood4U explores how a digital platform can make donor discovery and connection easier.",
    solution:
      "I developed a web application with a frontend and backend that supports a blood donor connection workflow.",
    features: [
      "Blood donor connection concept",
      "User-focused application interface",
      "Frontend and backend integration",
      "API-based application communication",
    ],
    technologies: [
      "React.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "REST API",
    ],
    github: "https://github.com/ganesh2394/Blood4U",
    liveDemo: "https://blood4u.onrender.com",
    image: "/projects/blood4u.png",
    imageAlt: "Blood4U application preview",
    accent: "rose",
    icon: Layers,
  },
  {
    id: 2,
    title: "HomeHive",
    category: "Full Stack",
    subtitle: "Property Listing & Rental Platform",
    description:
      "A full-stack web application designed around property listings and rental discovery. It was developed to strengthen my understanding of frontend and backend integration using the MERN stack.",
    problem:
      "Finding and exploring property information online can involve multiple steps. HomeHive focuses on bringing property listing and rental-related information into a single web application.",
    solution:
      "I developed a web application using React on the frontend and Node.js, Express.js and MongoDB on the backend.",
    features: [
      "Property listing and discovery experience",
      "Frontend and backend integration",
      "REST API-based communication",
      "Database integration with MongoDB",
    ],
    technologies: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "JavaScript",
    ],
    github:
      "https://github.com/ganesh2394/HomeHive-Real-Estate-App",
    liveDemo:
      "https://app-homehivev1realestate.onrender.com/",
    image: "/projects/homehive.png",
    imageAlt: "HomeHive property listing application preview",
    accent: "cyan",
    icon: Globe,
  },
  {
    id: 3,
    title: "DevTracker",
    category: "Full Stack",
    subtitle: "Developer Job Application Tracker",
    description:
      "A modern full-stack MERN and TypeScript web application built to help developers organize job applications, track interview stages, and monitor career progress in one clean workspace.",
    problem:
      "Managing multiple job applications, interview dates, HR contacts, and offer statuses across scattered spreadsheets makes it easy to miss follow-ups.",
    solution:
      "I built a secure full-stack application with JWT authentication, interactive pipeline analytics, smart status filters, and detailed job record management.",
    features: [
      "Unified application dashboard with live pipeline metrics",
      "Status tracking across Applied, Interview, Offer, and Rejected stages",
      "Smart search and instant filtering by company, role, or work mode",
      "Secure JWT authentication and private user workspaces",
    ],
    technologies: [
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    github: "https://github.com/ganesh2394/devtracker-job-portal",
    liveDemo: "https://devtracker-ganesh.vercel.app/",
    image: "/projects/devtracker-jobportal.jpg",
    imageAlt: "DevTracker job application dashboard preview",
    accent: "blue",
    icon: BriefcaseBusiness,
  }
];

// --- PROJECT FILTERS ---
export const filters = [
  "All Projects",
  "Full Stack",
  "Frontend",
  "Backend",
];

// --- TECHNOLOGY CATEGORIES ---
export const frontendTechnologies = [
  "React.js",
  "Tailwind CSS",
  "HTML5",
  "CSS3",
];

export const backendTechnologies = [
  "Node.js",
  "Express.js",
  "MongoDB",
  "REST API",
  "MySQL",
];
