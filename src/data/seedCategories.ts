import type { Category } from "../types";
import { UNCATEGORIZED_ID, UNCATEGORIZED_NAME } from "../constants/icons";

export interface SeedCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

const now = () => new Date().toISOString();

export const SEED_CATEGORIES: SeedCategory[] = [
  { id: "cat-job-portals", name: "Job Portals", description: "Mainstream job boards and career platforms", icon: "briefcase", color: "blue" },
  { id: "cat-remote-jobs", name: "Remote Jobs", description: "Remote-first job boards and distributed work platforms", icon: "globe", color: "emerald" },
  { id: "cat-freelancing", name: "Freelancing", description: "Freelance marketplaces and contract work platforms", icon: "laptop", color: "violet" },
  { id: "cat-social-branding", name: "Social Media & Personal Branding", description: "Social networks and platforms for building your personal brand", icon: "users", color: "rose" },
  { id: "cat-developer-platforms", name: "Developer Platforms", description: "Code hosting, sandboxes, and developer infrastructure", icon: "code", color: "slate" },
  { id: "cat-developer-communities", name: "Developer Communities", description: "Communities, forums, and discussion platforms for developers", icon: "messages", color: "amber" },
  { id: "cat-ai-ml", name: "AI & Machine Learning", description: "AI tools, model hubs, notebooks, and ML resources", icon: "brain", color: "fuchsia" },
  { id: "cat-coding-practice", name: "Coding Practice", description: "Algorithm practice and competitive programming platforms", icon: "trophy", color: "orange" },
  { id: "cat-startup-business", name: "Startup & Business", description: "Startup directories, launch platforms, and business resources", icon: "rocket", color: "indigo" },
  { id: "cat-learning-courses", name: "Learning & Courses", description: "Online courses, tutorials, and skill-building platforms", icon: "graduation", color: "teal" },
  { id: "cat-design-creative", name: "Design & Creative Tools", description: "Design portfolios, UI tools, and creative communities", icon: "palette", color: "cyan" },
];

export function buildSeedCategories(): Category[] {
  const ts = now();
  return [
    {
      id: UNCATEGORIZED_ID,
      name: UNCATEGORIZED_NAME,
      description: "Bookmarks that do not belong to a specific category",
      icon: "folder",
      color: "slate",
      createdAt: ts,
      updatedAt: ts,
    },
    ...SEED_CATEGORIES.map((c) => ({
      id: c.id,
      name: c.name,
      description: c.description,
      icon: c.icon,
      color: c.color,
      createdAt: ts,
      updatedAt: ts,
    })),
  ];
}
