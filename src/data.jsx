import {
  FaJava,
  FaReact,
  FaPython,
  FaGitAlt,
  FaSitemap,
} from "react-icons/fa";
import {
  SiSpringboot,
  SiApachemaven,
  SiPostgresql,
  SiMongodb,
} from "react-icons/si";
import { IoLogoJavascript } from "react-icons/io5";

export const personalData = {
  name: "Chirag Singh",
  role: "Java Full Stack Developer",
  headlineRole: "Final-Year Computer Science Student | Java Backend Developer",
  education: "B.Tech CSE (2023–2027)",
  university: "Satyug Darshan Institute of Engineering and Technology",
  degree: "Bachelor of Technology in Computer Science Engineering",
  cgpa: "8.505",
  coursework: [
    "Data Structures",
    "Algorithms",
    "OOP",
    "DBMS",
    "Computer Networks",
    "OS",
  ],
  location: "Faridabad, Haryana, India",
  phone: "+91 9650596936",
  bio: "Computer Science student passionate about backend architecture, distributed systems, and scalable Java/Spring Boot applications.",
  links: {
    github: "https://github.com/iamchirag06",
    linkedin: "https://www.linkedin.com/in/iamchirag06",
    email: "mailto:singhchirag494@gmail.com",
    resume: "/Resume_Chirag_Singh.pdf",
  },
};

export const skills = [
  { name: "Java", icon: <FaJava /> },
  { name: "Spring Boot", icon: <SiSpringboot /> },
  { name: "Maven", icon: <SiApachemaven /> },
  { name: "React.js", icon: <FaReact /> },
  { name: "JavaScript", icon: <IoLogoJavascript /> },
  { name: "Python", icon: <FaPython /> },
  { name: "Postgres SQL", icon: <SiPostgresql /> },
  { name: "MongoDB", icon: <SiMongodb /> },
  { name: "Git", icon: <FaGitAlt /> },
  { name: "System Design", icon: <FaSitemap /> },
];

export const skillCategories = [
  {
    category: "Languages",
    items: ["Java (Core & Advanced)", "SQL", "JavaScript", "Python"],
  },
  {
    category: "Backend & APIs",
    items: [
      "Spring Boot",
      "Spring Security",
      "Hibernate / JPA",
      "RESTful APIs",
      "SpringDoc OpenAPI",
      "FastAPI",
    ],
  },
  {
    category: "Auth & Security",
    items: [
      "JWT",
      "OAuth2 (Google Sign-In)",
      "Role-Based Access Control",
      "Clerk",
    ],
  },
  {
    category: "Frontend",
    items: ["React.js", "Tailwind CSS", "Progressive Web Apps (PWA)"],
  },
  {
    category: "Databases & Storage",
    items: ["PostgreSQL", "MongoDB", "NeonDB", "Cloudinary"],
  },
  {
    category: "DevOps, Testing & Tools",
    items: [
      "Docker",
      "Maven",
      "Git",
      "GitHub",
      "Render",
      "JUnit",
      "Mockito",
      "Postman",
      "IntelliJ IDEA",
      "VS Code",
    ],
  },
  {
    category: "Core Competencies",
    items: [
      "Object-Oriented Programming (OOP)",
      "Data Structures & Algorithms (DSA)",
      "System Design",
    ],
  },
];

export const experience = [
  {
    company: "SDIET TECHIES",
    role: "Co-Lead",
    duration: "Nov 2024 – Present",
    details: [
      "Leading a technical community of 300+ students, organizing coding competitions, workshops, and hackathons to foster technical skill development",
      "Coordinating with team members to plan and execute technical events, improving student engagement by 40%",
      "Mentoring junior students in Java programming, DSA, and web development, conducting weekly study sessions",
      "Managing technical resources and collaborating with faculty to align club activities with curriculum goals",
    ],
    tech: ["Leadership", "Management", "Decision Making", "Events", "Speaker"],
  },
  {
    company: "Edunet Foundation",
    role: "Project Intern",
    duration: "Nov 2024 – Dec 2024",
    details: [
      "Developed scalable backend solutions using Java and Spring Boot, implementing RESTful APIs for data management",
      "Designed and optimized PostgreSQL database schemas, reducing query execution time by 30%",
      "Collaborated with cross-functional teams in an Agile environment, participating in daily standups and sprint planning",
      "Implemented multithreading concepts to improve application performance and handle concurrent user requests",
    ],
    tech: [
      "REST APIs",
      "Spring Boot",
      "PostgreSQL",
      "WebSocket",
      "Multithreading",
    ],
  },
];

export const projects = [
  {
    title: "ScholarPilot",
    desc: "AI-powered scholarship discovery, semantic matching, and automated ingestion ecosystem designed for Indian students. Crawls scattered government and private portals, extracts scholarship data using TinyFish AI, summarizes complex eligibility rules, and matches students to the financial aid they deserve.",
    tech: [
      "Java 21",
      "Spring Boot 3",
      "PostgreSQL",
      "JPA/Hibernate",
      "React 19",
      "TypeScript",
      "Go",
      "Python",
      "FastAPI",
      "Redis",
      "Qdrant",
      "TinyFish AI",
    ],
    github: "https://github.com/iamchirag06/ScholarPilot",
    live: "https://scholar-pilot-28zs.vercel.app/",
    features: [
      "Built the central Java 21 / Spring Boot 3 backend: API gateway and system of record exposing REST APIs for auth, profiles, matched schemes, and crawl control",
      "Implemented deterministic hard-rule matching (category, gender, domicile, income ceiling, merit overrides), then delegated semantic ranking to a Python FastAPI service",
      "Forwarded crawl jobs to a Go service, ingested scraped schemes via webhook, summarized eligibility rules through the AI service, and persisted them with JPA/Hibernate on PostgreSQL",
      "Real-time crawling progress tracking with Redis-backed asynchronous job queue and Qdrant vector search",
    ],
  },
  {
    title: "Straw2Cash",
    desc: "Straw2Cash connects farmers, balers, and industrial buyers through an AI-powered crop-residue marketplace, helping farmers earn from agricultural waste, improve residue management, and reduce stubble burning through technology.",
    tech: [
      "React 19",
      "TypeScript",
      "Go",
      "Java",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "DynamoDB",
      "Cedar",
      "AWS",
      "Tailwind CSS",
      "Vite",
    ],
    github: "https://github.com/DAbharat/Straw2Cash",
    features: [
      "AI-powered crop-residue marketplace connecting farmers, balers, and industrial buyers",
      "ICAR/PAU-based agronomic residue estimation and NASA FIRMS satellite fire intelligence",
      "Multilingual AI assistant (Hindi, Punjabi, English) via Strands Agents and Amazon Bedrock",
      "Polyglot microservices: React 19 frontend, Go marketplace, Java rules/contracts, Python AI",
      "Cedar policy-based authorization with role-based access control",
      "Geospatial burn-risk zones, 3-way escrow settlement simulation, and CO₂ abatement tracking",
    ],
  },
  {
    title: "Educational ERP Backend",
    desc: "Production-ready ERP backend built with Spring Boot for managing academic workflows (assignments, attendance, notifications, study materials) across Admin, Teacher, and Student roles.",
    tech: [
      "Spring Boot",
      "Spring Security",
      "PostgreSQL",
      "JWT",
      "OAuth2",
      "Hibernate/JPA",
      "SpringDoc OpenAPI",
      "Cloudinary",
      "Docker",
      "Render",
    ],
    github: "https://github.com/iamchirag06/ERP-Backend",
    live: "https://erp-backend-x4eh.onrender.com/scalar",
    features: [
      "Built production-ready ERP backend for managing assignments, attendance, notifications, and study materials across Admin, Teacher, and Student roles",
      "Implemented JWT-based authentication with Spring Security, OAuth2 (Google Sign-In), and role-based access control across 40+ REST endpoints",
      "Architected layered MVC application with clean domain-driven structure (Controllers → Services → Repositories) across 6 major modules",
      "Integrated Cloudinary for file storage, Gmail SMTP for email notifications, and Docker containerization for deployment",
      "Generated interactive API documentation via SpringDoc OpenAPI; deployed on Render",
    ],
  },
  {
    title: "AttendancePro",
    desc: "Full-Stack Progressive Web Application (PWA) with a responsive React frontend and a Spring Boot REST API delivering real-time attendance analytics to track the 75% university eligibility criteria.",
    tech: [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "JPA",
      "React",
      "Tailwind CSS",
      "PWA",
      "Clerk",
      "NeonDB",
      "Docker",
    ],
    github: "https://github.com/iamchirag06/attendance-frontend",
    live: "https://attendance-pro-06.vercel.app/",
    features: [
      "Developed a secure attendance tracking system with real-time analytics to check the 75% university eligibility criteria",
      "Architected a RESTful API using Spring Boot, implementing multi-user data isolation and secure header-based authentication via Clerk",
      "Designed a responsive Glassmorphism UI using React and Tailwind CSS, transforming it into an installable PWA for native-like mobile performance",
      "Optimized database interactions using PostgreSQL and JPA, managing complex logic for one-click undo operations and statistical calculations",
    ],
  },
  {
    title: "Trip Mate-Backend",
    desc: "A smart and personalized trip recommendation system that helps users discover ideal travel destinations based on their preferences.",
    tech: ["Spring Boot", "React", "MongoDB", "Java", "Maven"],
    github: "https://github.com/iamchirag06/Trip-Mate",
    live: "https://tripmate-1psz.onrender.com/",
    features: [
      "AI-driven suggestions based on user interests and travel history",
      "Itinerary planning with destination highlights",
      "RESTful API backend with Spring Boot",
      "MongoDB integration for storing user and trip data",
      "Proper request validations and status handling",
    ],
  },
  {
    title: "Java Chatting Application",
    desc: "A modern Java chat app with a polished Swing UI and real-time client–server messaging using socket programming.",
    tech: ["Java Swing", "Socket Programming", "Multithreading", "Java"],
    github: "https://github.com/iamchirag06/Chatting-Application-",
    live: "https://github.com/iamchirag06/Chatting-Application-",
    features: [
      "Custom Swing-based GUI with a user-friendly design",
      "Real-time messaging with timestamps",
      "Auto-scroll for smooth conversation navigation",
      "Active status display (e.g., 'Active Now')",
      "Iconic UI elements for video call, voice call, and more options (placeholders)",
    ],
  },
];

export const certificates = [
  {
    title: "Psychology of Learning",
    issuer: "NPTEL",
    date: "Jul–Oct 2026",
    file: "/certificates/nptel-psychology-learning-2026.pdf",
  },
  {
    title: "Python Web Developer",
    issuer: "ICT Academy",
    date: "Aug 2026",
  },
  {
    title: "Leadership and Team Effectiveness",
    issuer: "NPTEL",
    date: "Jan–Apr 2026",
    file: "/certificates/nptel-leadership-team-effectiveness-2026.pdf",
  },
  {
    title: "Conservation Geography",
    issuer: "NPTEL",
    date: "Jul–Oct 2024",
    file: "/certificates/nptel-conservation-geography-2024.pdf",
  },
  {
    title: "Training and Development",
    issuer: "NPTEL",
    date: "Jan–Apr 2024",
    file: "/certificates/nptel-training-development-2024.pdf",
  },
];

export const achievements = [
  {
    title: "Top 14 Finalist — HACK IIITD (Esya IIITD)",
    venue: "IIIT Delhi",
    date: "Oct 2026",
  },
  {
    title: "HackwithMAIT 5.0 — Qualified Round 1 (Innovative Track)",
    venue: "MAIT Delhi",
    date: "Oct 2024",
  },
];
