// Stand-in for a database: an in-memory list that lives as long as the server does.
export type Project = { name: string; slug: string; framework: string; visibility: "private" | "public"; updated: string };

export const frameworks = ["Next.js", "Astro", "Remix", "Plain HTML"];

const projects: Project[] = [
  { name: "Marketing site", slug: "marketing", framework: "Next.js", visibility: "public", updated: "Today" },
  { name: "Docs", slug: "docs", framework: "Astro", visibility: "public", updated: "Yesterday" },
  { name: "Admin", slug: "admin", framework: "Remix", visibility: "private", updated: "Dec 9" },
];

export async function listProjects() {
  return projects;
}

export async function addProject(project: Project) {
  projects.unshift(project);
}
