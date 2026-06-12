import { randomUUID } from "crypto";
import { requireAdmin } from "@/lib/auth";
import { readJson, writeJson } from "@/lib/storage";
import { uniqueSlug } from "@/lib/slug";
import type { PhotoSeries } from "@/types";

export const dynamic = "force-dynamic";

export async function GET() {
  const series = await readJson<PhotoSeries[]>("series.json", []);
  return Response.json(
    series.map((item) => ({
      ...item,
      likes: item.likes ?? 0,
      views: item.views ?? 0,
    }))
  );
}

export async function POST(request: Request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const body = await request.json();
  const series = await readJson<PhotoSeries[]>("series.json", []);
  const now = new Date().toISOString();
  const slug = uniqueSlug(
    body.title || "untitled",
    series.map((s) => s.slug)
  );

  const item: PhotoSeries = {
    id: randomUUID(),
    slug,
    title: body.title || "",
    coverImage: body.coverImage,
    description: body.description,
    photos: body.photos || [],
    year: body.year || new Date().getFullYear().toString(),
    featured: body.featured ?? false,
    status: body.status || "published",
    likes: body.likes ?? 0,
    views: body.views ?? 0,
    createdAt: now,
    updatedAt: now,
  };

  series.unshift(item);
  await writeJson("series.json", series);
  return Response.json(item, { status: 201 });
}
