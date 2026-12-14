
export type StackLayer = {
  letter: string;
  name: string;
  role: string;
  color: string;
};

export const stack: StackLayer[] = [
  { letter: "M", name: "MongoDB", role: "Data layer", color: "#5B8C7B" },
  { letter: "E", name: "Express", role: "Server layer", color: "#8B92A0" },
  { letter: "R", name: "React", role: "Interface layer", color: "#E8A33D" },
  { letter: "N", name: "Node.js", role: "Runtime layer", color: "#5B8C7B" },
];

export type Project = {
  id: string;
  name: string;
  description: string;
  tags: string[];
  image: string;
  year: string;
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: "expense-tracker",
    name: "Expense Tracker",
    description:
      "A budgeting app for tracking daily spending across custom categories, with monthly summaries and visual breakdowns of where money goes.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    image: "/Projects/expense-tracker.png",
    year: "2026",
    links: [],
  },
  {
    id: "futsal-pro",
    name: "Futsal Pro",
    description:
      "A futsal court booking platform for discovering courts and exploring booking options.",
    tags: ["React", "Node.js", "MongoDB"],
    image: "/Projects/futsal-pro.png",
    year: "2026",
    links: [
      {
        label: "Live demo",
        href: "https://futsal-nepal.netlify.app/",
      },
    ],
  },
  {
    id: "hair-salon",
    name: "Hair Salon Menu",
    description:
      "A website showcasing a hair salon's services, styles, and menu.",
    tags: ["React", "Tailwind CSS"],
    image: "/Projects/Hair-salon.png",
    year: "2026",
    links: [
      {
        label: "Live demo",
        href: "https://hairsalon-menu.netlify.app/"
      },
    ],
  },
  {
    id: "cleanride",
    name: "CleanRide Wash",
    description:
      "A website for a car wash service showcasing its services and offerings.",
    tags: ["React", "Tailwind CSS"],
    image: "/Projects/car-wash.png",
    year: "2026",
    links: [
      {
        label: "Live demo",
        href: "https://cleanridewash.netlify.app/",
      },
    ],
  },
  {
    id: "medicare",
    name: "MediCare Hospital",
    description:
      "A healthcare website presenting hospital information and services.",
    tags: ["React", "Tailwind CSS"],
    image: "/Projects/clinic.png",
    year: "2025",
    links: [
      {
        label: "Live demo",
        href: "https://siddhi-polyclinic.netlify.app/"
      }
    ],
  },
];

export type Skill = {
  name: string;
  color: string;
};

export const skills: Skill[] = [
  { name: "React", color: "#E8A33D" },
  { name: "TypeScript", color: "#8B92A0" },
  { name: "Node.js", color: "#5B8C7B" },
  { name: "Express", color: "#8B92A0" },
  { name: "MongoDB", color: "#5B8C7B" },
  { name: "Git", color: "#8B92A0" },
];

// Profile links and email
export const contact = {
  github: "https://github.com/shusank-chaudhary",
  linkedin: "https://www.linkedin.com/in/shusank-chaudhary-b2a239331/",
  email: "chaudharyshusank49@gmail.com",
};
