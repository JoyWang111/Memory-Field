import { randomUUID } from "crypto";
import { requireAdmin } from "@/lib/auth";
import { readJson, writeJson } from "@/lib/storage";
import { uniqueSlug } from "@/lib/slug";
import type { NotebookProject } from "@/types";

export const dynamic = "force-dynamic";

function normalizeNotebook(item: NotebookProject): NotebookProject {
  return {
    ...item,
    visibility: item.visibility ?? "public",
  };
}

export async function GET() {
  const items = await readJson<NotebookProject[]>("notebook.json", []);
  return Response.json(items.map(normalizeNotebook));
}

export async function POST(request: Request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const body = await request.json();
  const items = await readJson<NotebookProject[]>("notebook.json", []);
  const now = new Date().toISOString();
  const slug = uniqueSlug(
    body.title || "project",
    items.map((p) => p.slug)
  );

  const item: NotebookProject = {
    id: randomUUID(),
    slug,
    title: body.title || "",
    motivation: body.motivation,
    observations: body.observations,
    references: body.references || [],
    status: body.status || "drafting",
    publishStatus: body.publishStatus || "published",
    visibility: body.visibility ?? "public",
    moodboard: body.moodboard || [],
    shootingPlan: body.shootingPlan || [],
    progress: body.progress || [],
    relatedSeries: body.relatedSeries || [],
    createdAt: now,
    updatedAt: now,
  };

  items.unshift(item);
  await writeJson("notebook.json", items);
  return Response.json(item, { status: 201 });
}
