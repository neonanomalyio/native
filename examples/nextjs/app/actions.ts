"use server";

import { revalidatePath } from "next/cache";
import { addProject, frameworks, listProjects } from "../lib/projects";

export type FormState = {
  values: Record<string, string>;
  errors: Partial<Record<"name" | "slug" | "framework", string>>;
  saved?: string;
};

export async function createProject(_previous: FormState, formData: FormData): Promise<FormState> {
  const values = {
    name: String(formData.get("name") ?? "").trim(),
    slug: String(formData.get("slug") ?? "").trim(),
    framework: String(formData.get("framework") ?? ""),
    visibility: formData.get("visibility") === "public" ? "public" : "private",
  } as const;

  const errors: FormState["errors"] = {};
  if (!values.name) errors.name = "Give the project a name.";
  if (!/^[a-z0-9-]{2,32}$/.test(values.slug)) errors.slug = "Use 2 to 32 lowercase letters, numbers or dashes.";
  else if ((await listProjects()).some((p) => p.slug === values.slug)) errors.slug = `${values.slug} is taken.`;
  if (!frameworks.includes(values.framework)) errors.framework = "Choose a framework.";
  if (Object.keys(errors).length) return { values, errors };

  await addProject({ ...values, updated: "Just now" });
  revalidatePath("/");
  return { values: {}, errors: {}, saved: values.name };
}
