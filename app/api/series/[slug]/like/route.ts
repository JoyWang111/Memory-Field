import { readJson, writeJson } from "@/lib/storage";
import { findSeriesIndexBySlugOrId } from "@/lib/series-utils";
import {
  addSeriesLike,
  hasSeriesLike,
  removeSeriesLike,
} from "@/lib/series-likes";
import { getVisitorIdFromRequest } from "@/lib/visitor";
import type { PhotoSeries } from "@/types";

export const dynamic = "force-dynamic";

type Params = { params: { slug: string } };

export async function POST(request: Request, { params }: Params) {
  const visitorId = getVisitorIdFromRequest(request);
  if (!visitorId) {
    return Response.json({ error: "访客标识缺失" }, { status: 400 });
  }

  const series = await readJson<PhotoSeries[]>("series.json", []);
  const index = findSeriesIndexBySlugOrId(series, params.slug);

  if (index === -1) {
    return Response.json({ error: "未找到" }, { status: 404 });
  }

  const current = series[index];
  const alreadyLiked = await hasSeriesLike(current.slug, visitorId);

  if (!alreadyLiked) {
    await addSeriesLike(current.slug, visitorId);
    const likes = (current.likes ?? 0) + 1;
    series[index] = {
      ...current,
      likes,
      updatedAt: new Date().toISOString(),
    };
    await writeJson("series.json", series);
    return Response.json({ liked: true, likes });
  }

  return Response.json({ liked: true, likes: current.likes ?? 0 });
}

export async function DELETE(request: Request, { params }: Params) {
  const visitorId = getVisitorIdFromRequest(request);
  if (!visitorId) {
    return Response.json({ error: "访客标识缺失" }, { status: 400 });
  }

  const series = await readJson<PhotoSeries[]>("series.json", []);
  const index = findSeriesIndexBySlugOrId(series, params.slug);

  if (index === -1) {
    return Response.json({ error: "未找到" }, { status: 404 });
  }

  const current = series[index];
  const removed = await removeSeriesLike(current.slug, visitorId);

  if (removed) {
    const likes = Math.max(0, (current.likes ?? 0) - 1);
    series[index] = {
      ...current,
      likes,
      updatedAt: new Date().toISOString(),
    };
    await writeJson("series.json", series);
    return Response.json({ liked: false, likes });
  }

  return Response.json({ liked: false, likes: current.likes ?? 0 });
}
