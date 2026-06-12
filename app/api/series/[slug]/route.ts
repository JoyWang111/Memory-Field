import { readJson, writeJson } from "@/lib/storage";
import { requireAdmin } from "@/lib/auth";
import { findSeriesBySlugOrId, findSeriesIndexBySlugOrId } from "@/lib/series-utils";
import { hasSeriesLike } from "@/lib/series-likes";
import { getVisitorIdFromRequest } from "@/lib/visitor";
import { uniqueSlug } from "@/lib/slug";
import type { PhotoSeries } from "@/types";

export const dynamic = "force-dynamic";

type Params = { params: { slug: string } };

export async function GET(request: Request, { params }: Params) {
  const series = await readJson<PhotoSeries[]>("series.json", []);
  const item = findSeriesBySlugOrId(series, params.slug);
  if (!item) return Response.json({ error: "未找到" }, { status: 404 });

  const visitorId = getVisitorIdFromRequest(request);
  const liked = visitorId
    ? await hasSeriesLike(item.slug, visitorId)
    : false;

  return Response.json({
    ...item,
    likes: item.likes ?? 0,
    views: item.views ?? 0,
    liked,
  });
}

export async function PUT(request: Request, { params }: Params) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const body = await request.json();
  const series = await readJson<PhotoSeries[]>("series.json", []);
  const index = findSeriesIndexBySlugOrId(series, params.slug);
  if (index === -1) return Response.json({ error: "未找到" }, { status: 404 });

  const current = series[index];
  const title = body.title ?? current.title;
  const slug =
    body.title && body.title !== current.title
      ? uniqueSlug(
          title,
          series.filter((s) => s.id !== current.id).map((s) => s.slug)
        )
      : current.slug;

  series[index] = {
    ...current,
    ...body,
    slug,
    updatedAt: new Date().toISOString(),
  };

  await writeJson("series.json", series);
  return Response.json(series[index]);
}

export async function DELETE(request: Request, { params }: Params) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const series = await readJson<PhotoSeries[]>("series.json", []);
  const current = findSeriesBySlugOrId(series, params.slug);
  if (!current) return Response.json({ error: "未找到" }, { status: 404 });

  const filtered = series.filter((s) => s.id !== current.id);
  await writeJson("series.json", filtered);
  return Response.json({ ok: true });
}
