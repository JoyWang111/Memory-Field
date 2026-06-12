import { randomUUID } from "crypto";
import { requireAdmin } from "@/lib/auth";
import { readJson, writeJson } from "@/lib/storage";
import { uniqueSlug } from "@/lib/slug";
import type { Photographer } from "@/types";

export const dynamic = "force-dynamic";

export async function GET() {
  const items = await readJson<Photographer[]>("photographers.json", []);
  return Response.json(items);
}

export async function POST(request: Request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const body = await request.json();
  const items = await readJson<Photographer[]>("photographers.json", []);
  const now = new Date().toISOString();
  const slug = uniqueSlug(
    body.name || "photographer",
    items.map((p) => p.slug)
  );

  const item: Photographer = {
    id: randomUUID(),
    slug,
    name: body.name || "",
    avatar: body.avatar,
    styleTags: body.styleTags || [],
    introduction: body.introduction,
    myUnderstanding: body.myUnderstanding,
    learningPoints: body.learningPoints || [],
    referenceImages: body.referenceImages || [],
    createdAt: now,
    updatedAt: now,
  };

  items.unshift(item);
  await writeJson("photographers.json", items);
  return Response.json(item, { status: 201 });
}
