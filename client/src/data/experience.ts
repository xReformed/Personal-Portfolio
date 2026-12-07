export type Job = {
  role: string;
  company: string;
  location: string;
  start: string;
  // Leave out for a current role; it shows as "Present"
  end?: string;
  highlights: string[];
  tech: string[];
};

// Newest first
export const experience: Job[] = [
  {
    role: "Software Developer",
    company: "UNA Financing Corporation",
    location: "Mandaluyong City",
    start: "Jan 2026",
    highlights: [
      "Maintain UNApp, the microfinancing app borrowers use to apply for loans, serving more than 10,000 clients.",
      "Fix bugs and roll out updates across its React front end, .NET back end, MySQL database and Azure services.",
      "Built the company's HR onboarding and internal HR processes.",
    ],
    tech: ["React", ".NET", "MySQL", "Azure"],
  },
];
