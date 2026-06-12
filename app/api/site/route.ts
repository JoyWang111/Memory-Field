import { readJson, writeJson } from "@/lib/storage";
import { requireAdmin } from "@/lib/auth";
import type { SiteSettings } from "@/types";

export const dynamic = "force-dynamic";

const DEFAULT: SiteSettings = { thinkingTags: [] };

export async function GET() {
  const data = await readJson<SiteSettings>("site.json", DEFAULT);
  return Response.json(data);
}

export async function PUT(request: Request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const body = (await request.json()) as Partial<SiteSettings>;
  const current = await readJson<SiteSettings>("site.json", DEFAULT);
  const updated = { ...current, ...body };
  await writeJson("site.json", updated);
  return Response.json(updated);
}
