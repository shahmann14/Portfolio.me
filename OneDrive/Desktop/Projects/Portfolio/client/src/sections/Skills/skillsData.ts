export interface SkillCategory {
  title: string;
  description: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    description: "Developing server-side applications and APIs.",
    skills: ["Node.js", "Express.js", "Python", "FastAPI"],
  },
  {
    title: "Database Management",
    description: "Working with databases and data management.",
    skills: ["MongoDB", "MongoDB Compass", "MySQL"],
  },
  {
    title: "Tools & Technologies",
    description: "Tools used for development and collaboration.",
    skills: ["Git", "GitHub", "VS Code", "Vite", "Postman"],
  },
];