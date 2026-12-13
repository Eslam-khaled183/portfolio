import { PortfolioData } from "../types/portfolio";

export const portfolioData: PortfolioData = {
  name: "Eslam Khaled",
  title: "Full-Stack Developer (MERN)",
  location: "Cairo, Egypt",
  email: "ek8544922@gmail.com",
  phone: "+20 106 464 3135",
  github: "https://github.com/Eslam-khaled183",
  summary:
    "Full-Stack Developer specializing in modern React, Next.js, and Node.js ecosystems. Experienced in building real-time web applications, automating internal workflows, and mentoring aspiring developers.",
  skills: [
    {
      title: "Frontend Technologies",
      items: [
        "Next.js",
        "React.js",
        "TypeScript",
        "JavaScript (ES6+)",
        "Redux",
        "Tailwind CSS",
        "Material-UI (MUI)",
        "HTML5",
        "CSS3",
        "Responsive Design",
      ],
    },
    {
      title: "Backend & Databases",
      items: [
        "Node.js",
        "Express.js",
        "MongoDB",
        "RESTful APIs",
        "Socket.io",
        "JSON Server",
      ],
    },
    {
      title: "Programming Languages",
      items: ["JavaScript", "TypeScript", "Java", "C++", "C#"],
    },
    {
      title: "Tools & Platforms",
      items: ["Git", "GitHub", "Firebase", "Vercel"],
    },
  ],
  experience: [
    {
      role: "Software Engineer & Led Technical Instructor",
      organization: "Information System Institute (ISI), Armed Forces",
      period: "10/2024 – 05/2026",
      highlights: [
        "Developed and deployed a dynamic Payment Verification System using React.js, automating testing access and reducing manual verification time by 40%.",
        "Built and optimized an internal Daily Work System using JavaScript, improving attendance and absence tracking efficiency for 500+ personnel.",
        "Led Technical Instructor: Designed and delivered comprehensive programming curricula (Core Languages & Web Development), mentoring 150+ trainees.",
        "Technical Mentor: Guided 50+ aspiring web developers within the Web Community student activity through hands-on frontend workshops.",
      ],
    },
  ],
  projects: [
    {
      id: "ecommerce-app",
      title: "Full-Stack E-Commerce Platform",
      category: "Full-Stack",
      description:
        "A complete, responsive full-stack e-commerce web application featuring product catalog management, shopping cart state, and secure online checkout.",
      highlights: [
        "Integrated Stripe Checkout for secure online payments & order verification",
        "Automated cart clearing and real-time inventory synchronization",
        "Built product image upload pipeline and relational database modeling",
      ],
      techStack: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Prisma",
        "PostgreSQL",
        "Stripe",
      ],
      githubUrl: "https://github.com/Eslam-khaled183/ecommerce-fullstack", 
      liveUrl: "https://ecommerce-fullstack-one-sage.vercel.app/", 
      featured: true,
    },
    {
      id: "chat-app",
      title: "Real-Time Chat Application",
      category: "Full-Stack",
      description:
        "Seamless real-time messaging platform engineered with instant communication, live user presence, and security controls.",
      highlights: [
        "Instant messaging with live Typing Indicators & User Presence",
        "Secure User Blocking System with frontend & backend enforcement",
        "Public and private room communication architecture",
      ],
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io"],
      githubUrl: "https://github.com/Eslam-khaled183/chat", 
      liveUrl: "https://chat-app-sepia-sigma-11.vercel.app/", 
      featured: true,
    },
      {
      id: "admin-dashboard",
      title: "Real-Time Admin Dashboard",
      category: "Full-Stack",
      description:
        "A professional, fully responsive Full-Stack Admin Dashboard built with React.js and Material UI featuring live data synchronization.",
      highlights: [
        "Real-time data synchronization using Socket.io",
        "Role-based user authentication & complete CRUD system",
        "Responsive multi-device layout with Material-UI",
      ],
      techStack: ["React.js", "Material-UI", "Socket.io", "Node.js", "REST API"],
      githubUrl: "https://github.com/Eslam-khaled183/Admin_Dashboard", 
      liveUrl: "", 
      featured: true,
    },
    {
      id: "task-app",
      title: "Dynamic Task Management App",
      category: "Frontend",
      description:
        "A clean, responsive productivity application designed to streamline daily workflows with instant client-side state filtering.",
      highlights: [
        "Dynamic state filtering (All, Completed, Pending)",
        "Fast, intuitive UI built for daily task tracking",
        "Fully responsive across mobile and desktop screens",
      ],
      techStack: ["React.js", "JavaScript (ES6+)", "CSS3", "HTML5"],
      githubUrl: "https://github.com/Eslam-khaled183", 
      liveUrl: "", 
    },
    {
      id: "share-my-car",
      title: "Share My Car (Graduation Project)",
      category: "Mobile",
      description:
        "Smart carpooling mobile application designed to reduce group travel costs by matching commuters with similar routes.",
      highlights: [
        "Built mobile frontend with Flutter & Python/Flask RESTful APIs",
        "Integrated Data Science matching algorithms for route & ride quality",
        "Awarded Excellent grade at Ain Shams University",
      ],
      techStack: ["Flutter", "Python", "Flask", "RESTful APIs", "Data Science"],
      githubUrl: "https://github.com/Eslam-khaled183", 
      liveUrl: "", 
    },
  ],
  education: {
    degree: "Bachelor’s Degree in Computer Science",
    institution: "Ain Shams University",
    period: "09/2019 – 07/2023",
    grade: "Very Good",
    graduationProject: {
      title: '"Share My Car" Mobile App',
      grade: "Excellent",
      details: [
        "Engineered mobile frontend using Flutter integrated with a Python/Flask backend.",
        "Utilized Data Science algorithms via RESTful APIs to match users with similar routes.",
      ],
    },
  },
};