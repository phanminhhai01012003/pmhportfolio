export const profile = {
  name: "Phan Minh Hai",
  title: "Flutter Developer",
  avatar: "https://cdn.phototourl.com/anon/2026-11-29-060758cf-6997-4812-b280-57484dd1aebd.jpg",
  location: "Hanoi, Vietnam",
  email: "phanminhhai012003@gmail.com",
  phone: "+84 984 238 803",
  github: "https://github.com/phanminhhai01012003",
  linkedin: "https://www.linkedin.com/in/h%E1%BA%A3i-phan-minh-b70220344",
  summary:
    "I build Flutter apps that stay fast on real devices and hold up under real users — from coach–client fitness platforms to offline-first productivity tools.",
};

export const experience = [
  {
    period: "Apr 2025 — Aug 2025",
    company: "TechLead JSC",
    role: "Flutter Developer Intern",
    project: "Top Coach · outsourced fitness platform",
    stack: ["Flutter", "Provider", "REST API"],
    points: [
      "Shipped 10+ client-requested features covering workout plans, nutrition logs, activity tracking and in-app coach–member messaging.",
      "Cut app response time by over 20% by trimming unnecessary widget rebuilds and streamlining API calls, making daily logging noticeably smoother.",
      "Resolved 10+ production bugs ahead of client reviews, keeping releases on schedule and reducing crash-prone flows.",
    ],
  },
];

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  period: string;
  stack: string[];
  github: string;
  overview: string;
  highlights: string[];
};

export const projects: Project[] = [
  {
    slug: "abyssplan",
    name: "AbyssPlan",
    tagline: "Offline-first to-do app that syncs when you sign in",
    period: "Aug 2024 — Sep 2024",
    stack: ["Flutter", "Dart", "Firebase Auth", "Firestore", "Hive"],
    github: "https://github.com/phanminhhai01012003/todolistapp",
    overview:
      "A solo-built task planner designed so nothing gets lost: tasks live locally in Hive for guests and move to Firestore the moment a user signs in.",
    highlights: [
      "Full account lifecycle with Firebase Auth — sign-up, login, password reset and change, profile editing.",
      "Dual storage layer: Hive for instant offline access, Firestore for cross-device sync once authenticated.",
      "Time-boxed tasks with create, edit and delete flows, persisted across sessions.",
    ],
  },
  {
    slug: "pmhfoodrecipe",
    name: "PMHFoodRecipe",
    tagline: "Social recipe platform with cookbooks, follows and comments",
    period: "Sep 2024 — Nov 2024",
    stack: ["Flutter", "Provider", "Firebase", "SharedPreferences"],
    github: "https://github.com/phanminhhai01012003/food_recipe_app",
    overview:
      "A community app where home cooks publish, discover and organise recipes — built end-to-end by one developer in under three months.",
    highlights: [
      "Three sign-in options (email, Google, Facebook) plus account deletion to meet store privacy rules.",
      "Recipe publishing with search by title and category, so users find a dish in a couple of taps.",
      "Social layer: likes, comments, shares, saves, reports and follower-based personal pages.",
      "Personal cookbooks to group recipes, with history of viewed and saved dishes.",
    ],
  },
];

export const skills = [
  { group: "Core", items: ["Dart", "Flutter"] },
  { group: "State management", items: ["Provider", "GetX"] },
  { group: "Data & services", items: ["Firebase", "Firestore", "Hive", "SharedPreferences", "REST API", "JSON"] },
  { group: "Tooling", items: ["Git", "GitHub", "Android Studio", "VS Code", "Postman", "Figma"] },
  { group: "AI-assisted dev", items: ["Cursor", "GitHub Copilot", "ChatGPT", "Gemini"] },
  { group: "Working style", items: ["Clear communication", "Teamwork", "Self-directed learning", "Problem solving"] },
];

export const education = {
  school: "Hanoi University of Civil Engineering",
  degree: "B.Eng. Software Engineering",
  period: "2021 — 2025",
  extra: "TOEIC 705",
};
