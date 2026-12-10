export interface Project {
  title: string;
  category: string;
  description: string;
  technologies: string[];
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    title: "Smart Bus Booking System",
    category: "Full-Stack Web Application",
    description:
      "A bus booking platform where users can search buses, check seat availability, select seats, and book tickets.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB"],
    highlights: [
      "Bus search and availability",
      "Seat selection and booking",
      "REST API integration",
    ],
  },
  {
    title: "Edu4ce",
    category: "Education Platform",
    description:
      "A web-based education platform designed to bring learning resources, courses, exams, and productivity tools together.",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    highlights: [
      "Learning dashboard",
      "Course and resource sections",
      "Responsive interface",
    ],
  },
  {
    title: "Eventify",
    category: "Event Management Platform",
    description:
      "An event portal for discovering and managing events such as hackathons, workshops, concerts, and sports activities.",
    technologies: ["Laravel", "PHP", "Bootstrap", "MySQL"],
    highlights: [
      "Multiple event categories",
      "Event listing interface",
      "Responsive design",
    ],
  },
  {
    title: "AI-Powered Invoice Risk Scanner",
    category: "AI / Full-Stack Application",
    description:
      "An invoice analysis platform designed to help identify potential risks, duplicate invoices, and data mismatches.",
    technologies: ["React", "Tailwind CSS", "Python", "FastAPI"],
    highlights: [
      "Invoice upload interface",
      "Vendor and ledger analysis",
      "Risk and mismatch detection",
    ],
  },
];