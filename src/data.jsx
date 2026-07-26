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
  role: " Java Full Stack Developer",
  education: "B.Tech CSE (2023-2027)",
  location: "Faridabad, India",
  bio: "Computer Science Student passionate about Backend architecture and System design.",
  resume: " ",
  links: {
    github: "https://github.com/iamchirag06",
    linkedin: "https://www.linkedin.com/in/iamchirag06",
    email: "mailto:singhchirag494@gmail.com",
    resume: "/Resume_ChiragSingh.pdf",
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

export const experience = [
  {
    company: "SDIET TECHIES",
    role: "Co-Lead",
    duration: "Nov 2024 - Present",
    details: [
      "Leading a technical community of 300+ students, organizing coding competitions, workshops, and hackathons to foster technical skill development",
      "Coordinating with team members to plan and execute technical events, improving student engagement by 40% ",
      "Mentoring  junior  students  in  Java  programming,  DSA,  and  web  development,  conducting  weekly  study  sessions",
      "Managing  technical  resources  and  collaborating  with  faculty  to  align  club  activities  with  curriculum  goals",
    ],
    tech: ["Leadership", "Management", "Decision Making", "Events", "Speaker"],
  },
  {
    company: "Edunet  Foundation",
    role: "Project Intern",
    duration: "Nov 2024 - Dec 2024",
    details: [
      "Developed scalable backend solutions using Java and Spring Boot, implementing RESTful APIs for data management ",
      "Designed and  optimized  PostgreSQL  database schemas,  reducing  query  execution  time  by  30% ",
      "Collaborated  with  cross-functional  teams  in  an  Agile  environment,  participating  in  daily  standups  and  sprint planning ",
      "Implemented multithreading concepts to improve application performance and handle concurrent user requests",
    ],
    tech: [
      "Rest APIs",
      "Spring Boot",
      "PostgreSQL",
      "WebSocket",
      "Multithreading",
    ],
  },
];

export const projects = [
   {
    title: "Educational ERP Backend",
    desc: "Scalable ERP backend built with Spring Boot, offering secure and modular RESTful APIs for core enterprise operations and data management.",
    tech: ["Spring Boot", "RESTful APIs", "PostgreSQL", "Java", "Maven"],
    github: "https://github.com/iamchirag06/ERP-Backend",
    live: "https://erp-backend-x4eh.onrender.com/scalar",
    features: [
      "Modular ERP backend with Spring Boot and layered architecture",
      "Role-based authentication and authorization for secure access",
      "RESTful APIs for core ERP modules like users, inventory, and operations",
      "PostgreSQL integration for persistent business data management",
      "Robust request validation, exception handling, and clear HTTP status responses",
    ],
  },
  {
    title: "AttendancePro",
    desc: "Modern attendance management system with a polished React frontend and a scalable Spring Boot backend delivering clean RESTful APIs.",
    tech: ["Spring Boot", "React", "NeonDB", "Docker", "Clerk"],
    github: "https://github.com/iamchirag06/attendance-frontend",
    live: "https://attendance-pro-06.vercel.app/", // Add your live demo URL here
    features: [
      "Smart dashboard with real-time averages and target goals",
      "One-click attendance (Present/Absent) with Undo",
      "Detailed subject history logs and management",
      "Responsive design for all devices",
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
