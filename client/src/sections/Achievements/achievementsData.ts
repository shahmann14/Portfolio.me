export interface Achievement {
  title: string;
  organization: string;
  category: string;
  description: string;
  highlights: string[];
  year: string;
}

export const achievements: Achievement[] = [
  {
    title: "TETRATHON",
    organization: "Neofolks",
    category: "Hackathon",
    description:
      "Participated in a 36-hour online hackathon sprint, representing ITM(SLS) Baroda University.",
    highlights: [
      "Represented the university as its only participating team.",
      "Collaborated with teammates during an intensive online sprint.",
      "Worked on developing and presenting a project idea.",
    ],
    year: "2026",
  },
];